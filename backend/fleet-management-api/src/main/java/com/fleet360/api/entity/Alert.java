package com.fleet360.api.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "alerts")
@Getter @Setter
public class Alert {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Multi-tenant
    @NotBlank
    @Column(name = "organization_id", nullable = false)
    private String organizationId;

    // Relations
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vehicle_id", nullable = false)
    private Vehicle vehicle;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "driver_id")
    private Driver driver;

    // Types
    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false, length = 40)
    private AlertType type;

    @Enumerated(EnumType.STRING)
    @Column(name = "severity", nullable = false, length = 20)
    private Severity severity;

    // Contenu
    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "description", columnDefinition = "text")
    private String description;

    @Column(name = "value_detected")
    private String valueDetected;

    @Column(name = "limit_value")
    private String limitValue;

    @Column(name = "duration_text")
    private String durationText;

    @Column(name = "location_text")
    private String locationText;

    // Résolution / Archivage
    @Column(name = "resolved", nullable = false)
    private boolean resolved = false;

    @Column(name = "resolved_at")
    private LocalDateTime resolvedAt;

    @Column(name = "resolved_by")
    private String resolvedBy;

    @Column(name = "archived", nullable = false)
    private boolean archived = false;

    // Création
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public enum AlertType {
        SPEEDING, GEOFENCE, MAINTENANCE, FUEL, UNAUTHORIZED, ACCIDENT, BATTERY, DRIVER
    }

    public enum Severity {
        CRITICAL, HIGH, MEDIUM, LOW
    }
}
