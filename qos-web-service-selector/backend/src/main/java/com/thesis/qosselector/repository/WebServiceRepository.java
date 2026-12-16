package com.thesis.qosselector.repository;

import com.thesis.qosselector.entity.WebService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WebServiceRepository extends JpaRepository<WebService, Long> {
    boolean existsByEndpointUrl(String endpointUrl);
}