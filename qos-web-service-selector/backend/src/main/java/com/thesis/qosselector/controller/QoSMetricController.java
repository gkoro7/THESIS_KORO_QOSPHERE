package com.thesis.qosselector.controller;

import com.thesis.qosselector.dto.CreateQoSMetricRequest;
import com.thesis.qosselector.entity.QoSMetric;
import com.thesis.qosselector.service.QoSMetricService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/services/{serviceId}/qos")
public class QoSMetricController {

    private final QoSMetricService qoSMetricService;

    public QoSMetricController(QoSMetricService qoSMetricService) {
        this.qoSMetricService = qoSMetricService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public QoSMetric createQoSMetric(@PathVariable Long serviceId,
                                     @Valid @RequestBody CreateQoSMetricRequest request) {
        return qoSMetricService.createQoSMetric(serviceId, request);
    }
}