package com.thesis.qosselector.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateQoSMetricRequest {

    @NotNull(message = "Response time is required")
    private Double responseTime;

    @NotNull(message = "Availability is required")
    private Double availability;

    @NotNull(message = "Throughput is required")
    private Double throughput;

    @NotNull(message = "Successability is required")
    private Double successability;

    @NotNull(message = "Reliability is required")
    private Double reliability;

    @NotNull(message = "Latency is required")
    private Double latency;
}