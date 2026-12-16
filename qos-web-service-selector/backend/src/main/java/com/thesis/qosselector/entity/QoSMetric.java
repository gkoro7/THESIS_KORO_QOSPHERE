package com.thesis.qosselector.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "qos_metrics")
@Getter
@Setter
@NoArgsConstructor
public class QoSMetric {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double responseTime;
    private Double availability;
    private Double throughput;
    private Double successability;
    private Double reliability;
    private Double latency;

    @OneToOne
    @JoinColumn(name = "web_service_id", nullable = false, unique = true)
    private WebService webService;
}