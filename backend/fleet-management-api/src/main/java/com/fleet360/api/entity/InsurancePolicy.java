package com.fleet360.api.entity;


import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity @Table(name = "insurance_policies")
@Data
public class InsurancePolicy {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="vehicle_id", nullable=false)
    private Vehicle vehicle;

    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="partner_id", nullable=false)
    private InsurancePartner partner;

    @Column(nullable=false)
    private String policyNumber;

    private LocalDate startDate;
    private LocalDate expirationDate;

    private Long premium;              // XOF/an
    private String coverageType;       // "Tous risques"

    private Integer drivingScore = 75; // 0..100
    private Integer claimsHistory = 0; // nb sinistres

    @Enumerated(EnumType.STRING)
    private Status status = Status.ACTIVE;

    @CreationTimestamp private LocalDateTime createdAt;
    @UpdateTimestamp private LocalDateTime updatedAt;

    public enum Status { ACTIVE, EXPIRING, EXPIRED }
}