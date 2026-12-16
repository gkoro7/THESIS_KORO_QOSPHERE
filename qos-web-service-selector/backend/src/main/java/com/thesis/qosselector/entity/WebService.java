package com.thesis.qosselector.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "web_services")
@Getter
@Setter
@NoArgsConstructor
public class WebService {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String serviceName;

    @Column(nullable = false)
    private String providerName;

    @Column(nullable = false, unique = true)
    private String endpointUrl;

    private String description;

    @Column(nullable = false)
    private String category;

    @JsonIgnore
    @OneToOne(mappedBy = "webService", cascade = CascadeType.ALL)
    private QoSMetric qosMetric;
}