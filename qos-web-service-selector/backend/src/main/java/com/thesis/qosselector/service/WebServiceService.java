package com.thesis.qosselector.service;

import com.thesis.qosselector.dto.CreateWebServiceRequest;
import com.thesis.qosselector.dto.ServiceWithQoSResponse;
import com.thesis.qosselector.dto.SortedServiceResponse;
import com.thesis.qosselector.dto.TopServiceResponse;
import com.thesis.qosselector.entity.QoSMetric;
import com.thesis.qosselector.entity.QoSMetricType;
import com.thesis.qosselector.entity.WebService;
import com.thesis.qosselector.exception.ServiceNotFoundException;
import com.thesis.qosselector.repository.QoSMetricRepository;
import com.thesis.qosselector.repository.WebServiceRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
public class WebServiceService {

    private final WebServiceRepository webServiceRepository;
    private final QoSMetricRepository qoSMetricRepository;

    public WebServiceService(WebServiceRepository webServiceRepository, QoSMetricRepository qoSMetricRepository) {
        this.qoSMetricRepository = qoSMetricRepository;
        this.webServiceRepository = webServiceRepository;
    }

    public List<TopServiceResponse> getTopServices(int limit) {
        return qoSMetricRepository.findTopServices(PageRequest.of(0, limit));
    }

    public List<WebService> getAllServices() {
        return webServiceRepository.findAll();
    }

    public WebService getServiceById(Long id) {
        return webServiceRepository.findById(id)
                .orElseThrow(() -> new ServiceNotFoundException("Service not found with id: " + id));
    }

    public List<SortedServiceResponse> getSortedServices(String metric, String order, int limit) {
        Comparator<WebService> comparator = (a, b) -> Double.compare(
                extractMetricValue(a.getQosMetric(), metric),
                extractMetricValue(b.getQosMetric(), metric)
        );

        if ("desc".equalsIgnoreCase(order)) {
            comparator = comparator.reversed();
        }

        return webServiceRepository.findAll().stream()
                .filter(service -> service.getQosMetric() != null)
                .filter(service -> extractMetricValue(service.getQosMetric(), metric) != null)
                .sorted(comparator)
                .limit(limit)
                .map(service -> new SortedServiceResponse(
                        service.getId(),
                        service.getServiceName(),
                        extractMetricValue(service.getQosMetric(), metric)
                ))
                .toList();
    }

    private Double extractMetricValue(QoSMetric qos, String metric) {
        if (qos == null || metric == null) return null;

        return QoSMetricType.fromKey(metric)
                .map(type -> type.valueOf(qos))
                .orElse(null);
    }

    public List<ServiceWithQoSResponse> getAllServicesWithQoS() {
        return webServiceRepository.findAll().stream()
                .filter(service -> service.getQosMetric() != null)
                .map(service -> new ServiceWithQoSResponse(service, service.getQosMetric()))
                .toList();
    }

    public WebService createService(CreateWebServiceRequest request) {
        WebService webService = new WebService();
        webService.setServiceName(request.getServiceName());
        webService.setProviderName(request.getProviderName());
        webService.setEndpointUrl(request.getEndpointUrl());
        webService.setDescription(request.getDescription());
        webService.setCategory(request.getCategory());

        return webServiceRepository.save(webService);
    }
}
