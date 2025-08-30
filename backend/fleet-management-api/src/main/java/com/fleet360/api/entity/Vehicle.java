package com.fleet360.api.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.*;

@Entity
@Table(name = "vehicles")
@Getter
@Setter
@ToString(exclude = {"user", "devices", "telemetries", "drivers", "abonnements"})
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(name = "registration_number", nullable = false)
    private String registrationNumber;

    @Column(name = "brand")
    private String brand;

    @Column(name = "model")
    private String model;

    @Column(name = "vehicle_year")
    private String year;

    @Column(name = "color")
    private String color;

    @Column(name = "vin")
    private String vin;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private VehicleStatus status = VehicleStatus.INACTIVE;

    @Enumerated(EnumType.STRING)
    @Column(name = "fuel_type")
    private FuelType fuelType;

    @Column(name = "fuel_capacity")
    private Double fuelCapacity;

    @Column(name = "current_fuel_level")
    private Double currentFuelLevel;

    @Column(name = "odometer")
    private Long odometer;

    @Column(name = "last_maintenance_date")
    private LocalDateTime lastMaintenanceDate;

    @Column(name = "last_abbonement_date")
    private LocalDateTime lastAbbonementDate;

    @Column(name = "next_maintenance_date")
    private LocalDateTime nextMaintenanceDate;

    // Multi-tenant
    @NotBlank
    @Column(name = "organization_id", nullable = false)
    private String organizationId;

    @Enumerated(EnumType.STRING)
    @Column(name = "tenant_type")
    private TenantType tenantType;

    @Column(name = "tenant_id")
    private String tenantId;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Relations
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @OneToMany(mappedBy = "vehicle", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Set<Device> devices = new HashSet<>();

    @OneToMany(mappedBy = "vehicle", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Set<Telemetry> telemetries = new HashSet<>();

    @OneToMany(mappedBy = "vehicle", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Set<Driver> drivers = new HashSet<>();

    @OneToMany(mappedBy = "vehicle", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<Abonnement> abonnements = new ArrayList<>();

    // Helpers pour gérer la bidirectionnalité
    public void addAbonnement(Abonnement abonnement) {
        if (abonnement != null) {
            abonnement.setVehicle(this);
            this.abonnements.add(abonnement);
        }
    }

    public void removeAbonnement(Abonnement abonnement) {
        if (abonnement != null) {
            this.abonnements.remove(abonnement);
            abonnement.setVehicle(null);
        }
    }

    // Enums
    public enum VehicleStatus {
        ACTIVE, INACTIVE, MAINTENANCE, RETIRED
    }

    public enum FuelType {
        GASOLINE, DIESEL, ELECTRIC, HYBRID, LPG
    }

    public enum TenantType {
        INDIVIDUAL, BUSINESS
    }
}
