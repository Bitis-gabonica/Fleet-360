package com.fleet360.api.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity @Table(name = "technical_visits")
@Data
public class TechnicalVisit {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="vehicle_id", nullable=false)
    private Vehicle vehicle;

    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="center_id")
    private TechnicalCenter center;

    private LocalDate lastVisit;
    private LocalDate nextDue;

    @Enumerated(EnumType.STRING)
    private Status status = Status.OK;

    private LocalDate scheduledDate; // si SCHEDULED
    private String certificateNumber;
    private Boolean valid = true;

    @CreationTimestamp
    private LocalDateTime createdAt;

    public enum Status { OK, DUE, SCHEDULED }
}