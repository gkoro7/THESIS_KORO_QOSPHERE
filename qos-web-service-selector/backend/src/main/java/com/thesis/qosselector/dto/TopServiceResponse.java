package com.thesis.qosselector.dto;

public class TopServiceResponse {
    private final String name;
    private final Double score;

    public TopServiceResponse(String name, Number score) {
        this.name = name;
        this.score = score != null ? score.doubleValue() : null;
    }

    public String getName() {
        return name;
    }

    public Double getScore() {
        return score;
    }
}