package com.fleet360.api.dto.response;

import com.fleet360.api.entity.Vehicle;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class VehicleResponseDto {

    private Long id;

    private String registrationNumber;

    private String brand;

    private String model;
    private String year;
    private String color;
    private String vin;
    private Vehicle.VehicleStatus status = Vehicle.VehicleStatus.INACTIVE;
    private Vehicle.FuelType fuelType;
    private Double fuelCapacity;
    private Double currentFuelLevel;
    private Long odometer;
    private LocalDateTime lastMaintenanceDate;
    private LocalDateTime lastAbbonementDate;
    private LocalDateTime nextMaintenanceDate;
    private String organizationId;
    private Vehicle.TenantType tenantType;
    private String tenantId;


}
