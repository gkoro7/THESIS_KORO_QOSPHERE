package com.thesis.qosselector.dto;

public class SortedServiceResponse {
    private Long serviceId;
    private String serviceName;
    private Double metricValue;

    public SortedServiceResponse(Long serviceId, String serviceName, Double metricValue) {
        this.serviceId = serviceId;
        this.serviceName = serviceName;
        this.metricValue = metricValue;
    }

    public Long getServiceId() {
        return serviceId;
    }

    public String getServiceName() {
        return serviceName;
    }

    public Double getMetricValue() {
        return metricValue;
    }
}