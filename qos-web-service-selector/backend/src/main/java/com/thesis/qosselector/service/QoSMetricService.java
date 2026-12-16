package com.thesis.qosselector.service;

import com.thesis.qosselector.dto.CreateQoSMetricRequest;
import com.thesis.qosselector.entity.QoSMetric;
import com.thesis.qosselector.entity.WebService;
import com.thesis.qosselector.exception.ServiceNotFoundException;
import com.thesis.qosselector.repository.QoSMetricRepository;
import com.thesis.qosselector.repository.WebServiceRepository;
import org.springframework.stereotype.Service;

@Service
public class QoSMetricService {

    private final QoSMetricRepository qoSMetricRepository;
    private final WebServiceRepository webServiceRepository;

    public QoSMetricService(QoSMetricRepository qoSMetricRepository,
                            WebServiceRepository webServiceRepository) {
        this.qoSMetricRepository = qoSMetricRepository;
        this.webServiceRepository = webServiceRepository;
    }

    public QoSMetric createQoSMetric(Long serviceId, CreateQoSMetricRequest request) {
        WebService webService = webServiceRepository.findById(serviceId)
                .orElseThrow(() -> new ServiceNotFoundException("Service not found with id: " + serviceId));

        QoSMetric qosMetric = new QoSMetric();
        qosMetric.setResponseTime(request.getResponseTime());
        qosMetric.setAvailability(request.getAvailability());
        qosMetric.setThroughput(request.getThroughput());
        qosMetric.setSuccessability(request.getSuccessability());
        qosMetric.setReliability(request.getReliability());
        qosMetric.setLatency(request.getLatency());
        qosMetric.setWebService(webService);

        return qoSMetricRepository.save(qosMetric);
    }
}