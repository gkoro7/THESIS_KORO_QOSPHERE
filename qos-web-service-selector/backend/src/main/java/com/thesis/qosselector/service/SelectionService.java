package com.thesis.qosselector.service;

import com.thesis.qosselector.dto.MetricRange;
import com.thesis.qosselector.dto.RankedServiceResponse;
import com.thesis.qosselector.dto.SelectionCriteriaRequest;
import com.thesis.qosselector.dto.SelectionTargetRequest;
import com.thesis.qosselector.entity.QoSMetric;
import com.thesis.qosselector.entity.QoSMetricType;
import com.thesis.qosselector.entity.WebService;
import com.thesis.qosselector.repository.WebServiceRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.DoubleSummaryStatistics;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class SelectionService {

    private final WebServiceRepository webServiceRepository;

    public SelectionService(WebServiceRepository webServiceRepository) {
        this.webServiceRepository = webServiceRepository;
    }

    public List<RankedServiceResponse> rankServices(SelectionCriteriaRequest criteria) {
        List<WebService> services = getValidServices();

        if (services.isEmpty()) {
            return new ArrayList<>();
        }

        Map<String, MetricRange> ranges = computeRanges(services);
        List<RankedServiceResponse> ranked = new ArrayList<>();

        for (WebService service : services) {
            QoSMetric qos = service.getQosMetric();
            double finalScore = 0.0;

            for (QoSMetricType type : QoSMetricType.values()) {
                MetricRange range = ranges.get(type.getKey());
                double value = type.valueOf(qos);

                double normalized = type.isLowerIsBetter()
                        ? safeDivide(range.min(), value)
                        : safeDivide(value, range.max());

                finalScore += criteria.weightFor(type) * normalized;
            }

            ranked.add(new RankedServiceResponse(service, qos, finalScore));
        }

        ranked.sort(Comparator.comparing(RankedServiceResponse::getFinalScore).reversed());
        return ranked;
    }

    public Map<String, MetricRange> getQoSRanges() {
        return computeRanges(getValidServices());
    }

    public List<RankedServiceResponse> searchClosestServices(SelectionTargetRequest target) {
        List<WebService> services = getValidServices();

        if (services.isEmpty()) {
            return new ArrayList<>();
        }

        Map<String, MetricRange> ranges = computeRanges(services);

        Map<QoSMetricType, Double> normalizedTarget = new EnumMap<>(QoSMetricType.class);
        for (QoSMetricType type : QoSMetricType.values()) {
            MetricRange range = ranges.get(type.getKey());
            normalizedTarget.put(type, normalize(target.valueFor(type), range.min(), range.max()));
        }

        List<RankedServiceResponse> results = new ArrayList<>();

        for (WebService service : services) {
            QoSMetric qos = service.getQosMetric();
            double distance = 0.0;

            for (QoSMetricType type : QoSMetricType.values()) {
                MetricRange range = ranges.get(type.getKey());
                double value = normalize(type.valueOf(qos), range.min(), range.max());
                distance += Math.abs(value - normalizedTarget.get(type));
            }

            results.add(new RankedServiceResponse(service, qos, distance));
        }

        results.sort(Comparator.comparing(RankedServiceResponse::getFinalScore));
        return results;
    }

    private Map<String, MetricRange> computeRanges(List<WebService> services) {
        Map<String, MetricRange> ranges = new LinkedHashMap<>();

        for (QoSMetricType type : QoSMetricType.values()) {
            if (services.isEmpty()) {
                ranges.put(type.getKey(), new MetricRange(0.0, 0.0));
                continue;
            }

            DoubleSummaryStatistics stats = services.stream()
                    .mapToDouble(service -> type.valueOf(service.getQosMetric()))
                    .summaryStatistics();

            ranges.put(type.getKey(), new MetricRange(stats.getMin(), stats.getMax()));
        }

        return ranges;
    }

    private List<WebService> getValidServices() {
        return webServiceRepository.findAll().stream()
                .filter(service -> service.getQosMetric() != null)
                .toList();
    }

    private double safeDivide(double numerator, double denominator) {
        if (Double.compare(denominator, 0.0) == 0) {
            return 0.0;
        }
        return numerator / denominator;
    }

    private double normalize(double value, double min, double max) {
        if (Double.compare(max, min) == 0) {
            return 0.0;
        }
        return (value - min) / (max - min);
    }
}