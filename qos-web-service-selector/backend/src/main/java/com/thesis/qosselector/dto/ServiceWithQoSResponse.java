package com.thesis.qosselector.dto;

import com.thesis.qosselector.entity.QoSMetric;
import com.thesis.qosselector.entity.WebService;
import lombok.Getter;

@Getter
public class ServiceWithQoSResponse {

    private final Long id;
    private final String serviceName;
    private final String providerName;
    private final String endpointUrl;
    private final String description;
    private final String category;

    private final Double responseTime;
    private final Double availability;
    private final Double throughput;
    private final Double successability;
    private final Double reliability;
    private final Double latency;

    public ServiceWithQoSResponse(WebService service, QoSMetric qos) {
        this.id = service.getId();
        this.serviceName = service.getServiceName();
        this.providerName = service.getProviderName();
        this.endpointUrl = service.getEndpointUrl();
        this.description = service.getDescription();
        this.category = service.getCategory();

        this.responseTime = qos.getResponseTime();
        this.availability = qos.getAvailability();
        this.throughput = qos.getThroughput();
        this.successability = qos.getSuccessability();
        this.reliability = qos.getReliability();
        this.latency = qos.getLatency();
    }
}