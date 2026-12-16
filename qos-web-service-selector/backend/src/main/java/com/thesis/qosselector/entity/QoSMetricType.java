package com.thesis.qosselector.entity;

import java.util.Arrays;
import java.util.Optional;
import java.util.function.Function;


public enum QoSMetricType {

    RESPONSE_TIME("responseTime", true, QoSMetric::getResponseTime),
    AVAILABILITY("availability", false, QoSMetric::getAvailability),
    THROUGHPUT("throughput", false, QoSMetric::getThroughput),
    SUCCESSABILITY("successability", false, QoSMetric::getSuccessability),
    RELIABILITY("reliability", false, QoSMetric::getReliability),
    LATENCY("latency", true, QoSMetric::getLatency);

    private final String key;
    private final boolean lowerIsBetter;
    private final Function<QoSMetric, Double> getter;

    QoSMetricType(String key, boolean lowerIsBetter, Function<QoSMetric, Double> getter) {
        this.key = key;
        this.lowerIsBetter = lowerIsBetter;
        this.getter = getter;
    }

    public String getKey() {
        return key;
    }

    public boolean isLowerIsBetter() {
        return lowerIsBetter;
    }

    public double valueOf(QoSMetric qos) {
        Double value = getter.apply(qos);
        return value == null ? 0.0 : value;
    }

    public static Optional<QoSMetricType> fromKey(String key) {
        if (key == null) {
            return Optional.empty();
        }
        return Arrays.stream(values())
                .filter(type -> type.key.equalsIgnoreCase(key))
                .findFirst();
    }
}