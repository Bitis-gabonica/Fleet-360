package com.fleet360.api.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "vehicles")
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
    private Integer year;
    
    @Column(name = "color")
    private String color;
    
    @Column(name = "vin")
    private String vin;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private VehicleStatus status = VehicleStatus.INACTIVE;
    
    @Column(name = "fuel_type")
    @Enumerated(EnumType.STRING)
    private FuelType fuelType;
    
    @Column(name = "fuel_capacity")
    private Double fuelCapacity;
    
    @Column(name = "current_fuel_level")
    private Double currentFuelLevel;
    
    @Column(name = "odometer")
    private Long odometer;
    
    @Column(name = "last_maintenance_date")
    private LocalDateTime lastMaintenanceDate;
    
    @Column(name = "next_maintenance_date")
    private LocalDateTime nextMaintenanceDate;
    
    // Multi-tenant fields
    @NotBlank
    @Column(name = "organization_id", nullable = false)
    private String organizationId;
    
    @Column(name = "tenant_type")
    @Enumerated(EnumType.STRING)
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
    
    // Constructors
    public Vehicle() {}
    
    public Vehicle(String registrationNumber, String organizationId) {
        this.registrationNumber = registrationNumber;
        this.organizationId = organizationId;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getRegistrationNumber() {
        return registrationNumber;
    }
    
    public void setRegistrationNumber(String registrationNumber) {
        this.registrationNumber = registrationNumber;
    }
    
    public String getBrand() {
        return brand;
    }
    
    public void setBrand(String brand) {
        this.brand = brand;
    }
    
    public String getModel() {
        return model;
    }
    
    public void setModel(String model) {
        this.model = model;
    }
    
    public Integer getYear() {
        return year;
    }
    
    public void setYear(Integer year) {
        this.year = year;
    }
    
    public String getColor() {
        return color;
    }
    
    public void setColor(String color) {
        this.color = color;
    }
    
    public String getVin() {
        return vin;
    }
    
    public void setVin(String vin) {
        this.vin = vin;
    }
    
    public VehicleStatus getStatus() {
        return status;
    }
    
    public void setStatus(VehicleStatus status) {
        this.status = status;
    }
    
    public FuelType getFuelType() {
        return fuelType;
    }
    
    public void setFuelType(FuelType fuelType) {
        this.fuelType = fuelType;
    }
    
    public Double getFuelCapacity() {
        return fuelCapacity;
    }
    
    public void setFuelCapacity(Double fuelCapacity) {
        this.fuelCapacity = fuelCapacity;
    }
    
    public Double getCurrentFuelLevel() {
        return currentFuelLevel;
    }
    
    public void setCurrentFuelLevel(Double currentFuelLevel) {
        this.currentFuelLevel = currentFuelLevel;
    }
    
    public Long getOdometer() {
        return odometer;
    }
    
    public void setOdometer(Long odometer) {
        this.odometer = odometer;
    }
    
    public LocalDateTime getLastMaintenanceDate() {
        return lastMaintenanceDate;
    }
    
    public void setLastMaintenanceDate(LocalDateTime lastMaintenanceDate) {
        this.lastMaintenanceDate = lastMaintenanceDate;
    }
    
    public LocalDateTime getNextMaintenanceDate() {
        return nextMaintenanceDate;
    }
    
    public void setNextMaintenanceDate(LocalDateTime nextMaintenanceDate) {
        this.nextMaintenanceDate = nextMaintenanceDate;
    }
    
    public String getOrganizationId() {
        return organizationId;
    }
    
    public void setOrganizationId(String organizationId) {
        this.organizationId = organizationId;
    }
    
    public TenantType getTenantType() {
        return tenantType;
    }
    
    public void setTenantType(TenantType tenantType) {
        this.tenantType = tenantType;
    }
    
    public String getTenantId() {
        return tenantId;
    }
    
    public void setTenantId(String tenantId) {
        this.tenantId = tenantId;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
    
    public Set<Device> getDevices() {
        return devices;
    }
    
    public void setDevices(Set<Device> devices) {
        this.devices = devices;
    }
    
    public Set<Telemetry> getTelemetries() {
        return telemetries;
    }
    
    public void setTelemetries(Set<Telemetry> telemetries) {
        this.telemetries = telemetries;
    }
    
    public Set<Driver> getDrivers() {
        return drivers;
    }
    
    public void setDrivers(Set<Driver> drivers) {
        this.drivers = drivers;
    }
    
    // Enums
    public enum VehicleStatus {
        ACTIVE,
        INACTIVE,
        MAINTENANCE,
        RETIRED
    }
    
    public enum FuelType {
        GASOLINE,
        DIESEL,
        ELECTRIC,
        HYBRID,
        LPG
    }
    
    public enum TenantType {
        INDIVIDUAL,
        BUSINESS
    }
} 