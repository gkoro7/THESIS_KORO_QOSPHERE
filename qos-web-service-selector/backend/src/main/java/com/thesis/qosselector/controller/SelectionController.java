package com.thesis.qosselector.controller;

import com.thesis.qosselector.dto.*;
import com.thesis.qosselector.repository.WebServiceRepository;
import com.thesis.qosselector.service.SelectionService;
import com.thesis.qosselector.service.WebServiceService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/selection")
@CrossOrigin(origins = "http://localhost:5173")
public class SelectionController {

    private final SelectionService selectionService;
    private final WebServiceService webServiceService;

    public SelectionController(SelectionService selectionService, WebServiceService webServiceService) {
        this.selectionService = selectionService;
        this.webServiceService = webServiceService;
    }

    @PostMapping("/rank")
    public List<RankedServiceResponse> rankServices(
            @Valid @RequestBody SelectionCriteriaRequest request
    ) {
        return selectionService.rankServices(request);
    }

    @GetMapping("/ranges")
    public Map<String, MetricRange> getRanges() {
        return selectionService.getQoSRanges();
    }

    @GetMapping("/sorted")
    public List<SortedServiceResponse> getSortedServices(
            @RequestParam String metric,
            @RequestParam(defaultValue = "asc") String order,
            @RequestParam(defaultValue = "5") int limit
    ) {
        return webServiceService.getSortedServices(metric, order, limit);
    }

    @GetMapping("/with-qos")
    public List<ServiceWithQoSResponse> getAllServicesWithQoS() {
        return webServiceService.getAllServicesWithQoS();
    }

    @PostMapping("/search")
    public List<RankedServiceResponse> searchClosestServices(
            @Valid @RequestBody SelectionTargetRequest request
    ) {
        return selectionService.searchClosestServices(request);
    }
}
