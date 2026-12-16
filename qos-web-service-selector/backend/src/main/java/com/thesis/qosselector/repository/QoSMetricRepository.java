package com.thesis.qosselector.repository;

import com.thesis.qosselector.dto.TopServiceResponse;
import com.thesis.qosselector.entity.QoSMetric;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QoSMetricRepository extends JpaRepository<QoSMetric, Long> {

    @Query("""
        SELECT new com.thesis.qosselector.dto.TopServiceResponse(
            ws.serviceName,
            (q.availability * 0.3 + q.reliability * 0.3 + q.throughput * 0.2 + q.successability * 0.2)
        )
        FROM QoSMetric q
        JOIN q.webService ws
        ORDER BY (q.availability * 0.3 + q.reliability * 0.3 + q.throughput * 0.2 + q.successability * 0.2) DESC
    """)
    List<TopServiceResponse> findTopServices(Pageable pageable);
}