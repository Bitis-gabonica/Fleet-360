package com.fleet360.api.dto.response;

import com.fleet360.api.dto.request.DeviceDto;
import com.fleet360.api.entity.Device;
import com.fleet360.api.entity.Vehicle;
import jakarta.persistence.Column;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;

@Data
public class GetAllVehiclesDto {

    private Long id;
    private String registrationNumber;
    private String brand;
    private String model;
    private String year;
    private Vehicle.VehicleStatus vehicleStatus;
    private LocalDateTime lastMaintenanceDate;
    private List<DeviceDto> devices;

    public static GetAllVehiclesDto fromEntity(Vehicle vehicle) {
        GetAllVehiclesDto dto = new GetAllVehiclesDto();
        dto.setId(vehicle.getId());
        dto.setRegistrationNumber(vehicle.getRegistrationNumber());
        dto.setBrand(vehicle.getBrand());
        dto.setModel(vehicle.getModel());
        dto.setYear(vehicle.getYear() != null ? vehicle.getYear().toString() : null);
        dto.setVehicleStatus(vehicle.getStatus());
        dto.setLastMaintenanceDate(vehicle.getLastMaintenanceDate());
        dto.setDevices(
                vehicle.getDevices() == null
                        ? Collections.emptyList()
                        : vehicle.getDevices().stream()
                        .map(DeviceDto::toDto)
                        .toList()
        );
        return dto;
    }
}

