package com.thesis.qosselector.dto;

import com.thesis.qosselector.entity.QoSMetric;
import com.thesis.qosselector.entity.WebService;
import lombok.Getter;

@Getter
public class RankedServiceResponse {

    private final Long serviceId;
    private final String serviceName;
    private final String providerName;
    private final String category;
    private final Double finalScore;

    private final Double responseTime;
    private final Double availability;
    private final Double throughput;
    private final Double successability;
    private final Double reliability;
    private final Double latency;

    public RankedServiceResponse(WebService service, QoSMetric qos, double finalScore) {
        this.serviceId = service.getId();
        this.serviceName = service.getServiceName();
        this.providerName = service.getProviderName();
        this.category = service.getCategory();
        this.finalScore = finalScore;

        this.responseTime = qos.getResponseTime();
        this.availability = qos.getAvailability();
        this.throughput = qos.getThroughput();
        this.successability = qos.getSuccessability();
        this.reliability = qos.getReliability();
        this.latency = qos.getLatency();
    }
}