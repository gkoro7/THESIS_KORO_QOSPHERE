package com.thesis.qosselector.dto;

import com.thesis.qosselector.entity.QoSMetricType;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SelectionTargetRequest {

    @NotNull
    private Double responseTime;

    @NotNull
    private Double availability;

    @NotNull
    private Double throughput;

    @NotNull
    private Double successability;

    @NotNull
    private Double reliability;

    @NotNull
    private Double latency;

    public double valueFor(QoSMetricType type) {
        return switch (type) {
            case RESPONSE_TIME -> responseTime;
            case AVAILABILITY -> availability;
            case THROUGHPUT -> throughput;
            case SUCCESSABILITY -> successability;
            case RELIABILITY -> reliability;
            case LATENCY -> latency;
        };
    }
}