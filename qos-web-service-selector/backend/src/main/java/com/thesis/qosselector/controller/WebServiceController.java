package com.thesis.qosselector.controller;

import com.thesis.qosselector.dto.CreateWebServiceRequest;
import com.thesis.qosselector.dto.SortedServiceResponse;
import com.thesis.qosselector.dto.TopServiceResponse;
import com.thesis.qosselector.entity.WebService;
import com.thesis.qosselector.service.WebServiceService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
public class WebServiceController {

    private final WebServiceService webServiceService;

    public WebServiceController(WebServiceService webServiceService) {
        this.webServiceService = webServiceService;
    }

    @GetMapping
    public List<WebService> getAllServices() {
        return webServiceService.getAllServices();
    }

    @GetMapping("/{id}")
    public WebService getServiceById(@PathVariable Long id) {
        return webServiceService.getServiceById(id);
    }

    @GetMapping("/top")
    public List<TopServiceResponse> getTopServices(
            @RequestParam(defaultValue = "5") int limit
    ) {
        return webServiceService.getTopServices(limit);
    }

    @GetMapping("/sorted")
    public List<SortedServiceResponse> getSortedServices(
            @RequestParam String metric,
            @RequestParam(defaultValue = "asc") String order,
            @RequestParam(defaultValue = "5") int limit
    ) {
        return webServiceService.getSortedServices(metric, order, limit);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public WebService createService(@Valid @RequestBody CreateWebServiceRequest request) {
        return webServiceService.createService(request);
    }
}