package com.thesis.qosselector.service;

import com.thesis.qosselector.entity.QoSMetric;
import com.thesis.qosselector.entity.WebService;
import com.thesis.qosselector.repository.QoSMetricRepository;
import com.thesis.qosselector.repository.WebServiceRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.Optional;

@Service
public class QwsImportService {

    private static final Logger log = LoggerFactory.getLogger(QwsImportService.class);
    private static final String DATASET_FILE = "qws2.csv";

    private final WebServiceRepository webServiceRepository;
    private final QoSMetricRepository qoSMetricRepository;

    public QwsImportService(WebServiceRepository webServiceRepository,
                            QoSMetricRepository qoSMetricRepository) {
        this.webServiceRepository = webServiceRepository;
        this.qoSMetricRepository = qoSMetricRepository;
    }

    @Transactional
    public void importQwsDataset(int limit) {
        int processed = 0;
        int imported = 0;
        int skipped = 0;
        int invalid = 0;

        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(
                        new ClassPathResource(DATASET_FILE).getInputStream(),
                        StandardCharsets.UTF_8))) {

            String line;
            boolean firstLine = true;

            while ((line = reader.readLine()) != null) {
                line = line.replace("\uFEFF", "").trim();   // αφαίρεση BOM
                if (line.isEmpty()) {
                    continue;
                }

                if (firstLine) {
                    firstLine = false;
                    if (!Character.isDigit(line.charAt(0))) {
                        continue;
                    }
                }

                if (limit > 0 && processed >= limit) {
                    break;
                }
                processed++;

                Optional<QwsRecord> parsed = QwsRecord.parse(line);
                if (parsed.isEmpty()) {
                    invalid++;
                    continue;
                }
                QwsRecord r = parsed.get();

                if (webServiceRepository.existsByEndpointUrl(r.wsdlAddress())) {
                    skipped++;
                    continue;
                }

                WebService webService = new WebService();
                webService.setServiceName(r.serviceName());
                webService.setProviderName("QWS Dataset");
                webService.setEndpointUrl(r.wsdlAddress());
                webService.setDescription("Imported from QWS 2.0 Dataset");
                webService.setCategory("Dataset");

                WebService savedService = webServiceRepository.save(webService);

                QoSMetric qosMetric = new QoSMetric();
                qosMetric.setResponseTime(r.responseTime());
                qosMetric.setAvailability(r.availability());
                qosMetric.setThroughput(r.throughput());
                qosMetric.setSuccessability(r.successability());
                qosMetric.setReliability(r.reliability());
                qosMetric.setLatency(r.latency());
                qosMetric.setWebService(savedService);

                qoSMetricRepository.save(qosMetric);
                imported++;
            }

            log.info("QWS import completed. Rows read: {}, imported: {}, skipped (duplicate URL): {}, invalid: {}",
                    processed, imported, skipped, invalid);

        } catch (Exception e) {
            throw new RuntimeException("Failed to import QWS dataset", e);
        }
    }
}