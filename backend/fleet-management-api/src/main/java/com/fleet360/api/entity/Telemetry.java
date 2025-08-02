package com.fleet360.api.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "telemetries")
public class Telemetry {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotNull
    @Column(name = "vehicle_id", nullable = false)
    private Long vehicleId;
    
    @Column(name = "device_id")
    private Long deviceId;
    
    @Column(name = "latitude")
    private Double latitude;
    
    @Column(name = "longitude")
    private Double longitude;
    
    @Column(name = "altitude")
    private Double altitude;
    
    @Column(name = "speed")
    private Double speed;
    
    @Column(name = "heading")
    private Double heading;
    
    @Column(name = "fuel_level")
    private Double fuelLevel;
    
    @Column(name = "engine_rpm")
    private Integer engineRpm;
    
    @Column(name = "engine_temperature")
    private Double engineTemperature;
    
    @Column(name = "battery_voltage")
    private Double batteryVoltage;
    
    @Column(name = "tire_pressure_fl")
    private Double tirePressureFL;
    
    @Column(name = "tire_pressure_fr")
    private Double tirePressureFR;
    
    @Column(name = "tire_pressure_rl")
    private Double tirePressureRL;
    
    @Column(name = "tire_pressure_rr")
    private Double tirePressureRR;
    
    @Column(name = "odometer")
    private Long odometer;
    
    @Column(name = "ignition_status")
    private Boolean ignitionStatus;
    
    @Column(name = "door_status")
    private String doorStatus;
    
    @Column(name = "raw_data", columnDefinition = "TEXT")
    private String rawData;
    
    @CreationTimestamp
    @Column(name = "timestamp", nullable = false, updatable = false)
    private LocalDateTime timestamp;
    
    // Relations
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vehicle_id", insertable = false, updatable = false)
    private Vehicle vehicle;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "device_id", insertable = false, updatable = false)
    private Device device;
    
    // Constructors
    public Telemetry() {}
    
    public Telemetry(Long vehicleId, Double latitude, Double longitude, Double speed) {
        this.vehicleId = vehicleId;
        this.latitude = latitude;
        this.longitude = longitude;
        this.speed = speed;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Long getVehicleId() {
        return vehicleId;
    }
    
    public void setVehicleId(Long vehicleId) {
        this.vehicleId = vehicleId;
    }
    
    public Long getDeviceId() {
        return deviceId;
    }
    
    public void setDeviceId(Long deviceId) {
        this.deviceId = deviceId;
    }
    
    public Double getLatitude() {
        return latitude;
    }
    
    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }
    
    public Double getLongitude() {
        return longitude;
    }
    
    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }
    
    public Double getAltitude() {
        return altitude;
    }
    
    public void setAltitude(Double altitude) {
        this.altitude = altitude;
    }
    
    public Double getSpeed() {
        return speed;
    }
    
    public void setSpeed(Double speed) {
        this.speed = speed;
    }
    
    public Double getHeading() {
        return heading;
    }
    
    public void setHeading(Double heading) {
        this.heading = heading;
    }
    
    public Double getFuelLevel() {
        return fuelLevel;
    }
    
    public void setFuelLevel(Double fuelLevel) {
        this.fuelLevel = fuelLevel;
    }
    
    public Integer getEngineRpm() {
        return engineRpm;
    }
    
    public void setEngineRpm(Integer engineRpm) {
        this.engineRpm = engineRpm;
    }
    
    public Double getEngineTemperature() {
        return engineTemperature;
    }
    
    public void setEngineTemperature(Double engineTemperature) {
        this.engineTemperature = engineTemperature;
    }
    
    public Double getBatteryVoltage() {
        return batteryVoltage;
    }
    
    public void setBatteryVoltage(Double batteryVoltage) {
        this.batteryVoltage = batteryVoltage;
    }
    
    public Double getTirePressureFL() {
        return tirePressureFL;
    }
    
    public void setTirePressureFL(Double tirePressureFL) {
        this.tirePressureFL = tirePressureFL;
    }
    
    public Double getTirePressureFR() {
        return tirePressureFR;
    }
    
    public void setTirePressureFR(Double tirePressureFR) {
        this.tirePressureFR = tirePressureFR;
    }
    
    public Double getTirePressureRL() {
        return tirePressureRL;
    }
    
    public void setTirePressureRL(Double tirePressureRL) {
        this.tirePressureRL = tirePressureRL;
    }
    
    public Double getTirePressureRR() {
        return tirePressureRR;
    }
    
    public void setTirePressureRR(Double tirePressureRR) {
        this.tirePressureRR = tirePressureRR;
    }
    
    public Long getOdometer() {
        return odometer;
    }
    
    public void setOdometer(Long odometer) {
        this.odometer = odometer;
    }
    
    public Boolean getIgnitionStatus() {
        return ignitionStatus;
    }
    
    public void setIgnitionStatus(Boolean ignitionStatus) {
        this.ignitionStatus = ignitionStatus;
    }
    
    public String getDoorStatus() {
        return doorStatus;
    }
    
    public void setDoorStatus(String doorStatus) {
        this.doorStatus = doorStatus;
    }
    
    public String getRawData() {
        return rawData;
    }
    
    public void setRawData(String rawData) {
        this.rawData = rawData;
    }
    
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
    
    public Vehicle getVehicle() {
        return vehicle;
    }
    
    public void setVehicle(Vehicle vehicle) {
        this.vehicle = vehicle;
    }
    
    public Device getDevice() {
        return device;
    }
    
    public void setDevice(Device device) {
        this.device = device;
    }
} 