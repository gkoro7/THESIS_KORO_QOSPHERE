package com.thesis.qosselector.dto;

import com.thesis.qosselector.entity.QoSMetricType;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SelectionCriteriaRequest {

    @NotNull(message = "Response time weight is required")
    private Double responseTimeWeight;

    @NotNull(message = "Availability weight is required")
    private Double availabilityWeight;

    @NotNull(message = "Throughput weight is required")
    private Double throughputWeight;

    @NotNull(message = "Successability weight is required")
    private Double successabilityWeight;

    @NotNull(message = "Reliability weight is required")
    private Double reliabilityWeight;

    @NotNull(message = "Latency weight is required")
    private Double latencyWeight;

    public double weightFor(QoSMetricType type) {
        return switch (type) {
            case RESPONSE_TIME -> responseTimeWeight;
            case AVAILABILITY -> availabilityWeight;
            case THROUGHPUT -> throughputWeight;
            case SUCCESSABILITY -> successabilityWeight;
            case RELIABILITY -> reliabilityWeight;
            case LATENCY -> latencyWeight;
        };
    }
}