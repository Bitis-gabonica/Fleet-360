package com.fleet360.api.dto.response;

import com.fleet360.api.entity.*;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

public class MonitoringGpsDtoResponse {

    private Long id;
    private String registrationNumber;
    private String brand;
    private String model;
    private String year;
    private String color;
    private String vin;
    private String status;
    private String fuelType;
    private Double fuelCapacity;
    private LocalDateTime lastMaintenanceDate;
    private LocalDateTime nextMaintenanceDate;
    private LocalDateTime lastAbbonementDate;
    private TelemetryDtoResponse latestTelemetry;




}
