package com.fleet360.api.dto.request;

import com.fleet360.api.entity.Device;
import com.fleet360.api.entity.Vehicle;
import lombok.Data;

import java.util.Collections;
import java.util.List;
import java.util.Set;

@Data
public class VehicleDto2 {
    private String registrationNumber;
    private String brand;
    private String model;
    private String year;
    private List<DeviceDto> devices;





    public Vehicle toEntity() {
        Vehicle vehicle = new Vehicle();

        vehicle.setRegistrationNumber(this.registrationNumber);
        vehicle.setBrand(this.brand);
        vehicle.setModel(this.model);
        vehicle.setYear(this.year);

        // Conversion en Set<Device>
        if (this.devices != null) {
            Set<Device> deviceSet = this.devices.stream()
                    .map(DeviceDto::toEntity)
                    .collect(java.util.stream.Collectors.toSet());
            vehicle.setDevices(deviceSet);
        } else {
            vehicle.setDevices(Collections.emptySet());
        }

        return vehicle;
    }


    public static VehicleDto2 toDto(Vehicle vehicle) {
        if (vehicle == null) return null;

        VehicleDto2 dto = new VehicleDto2();
        dto.setRegistrationNumber(vehicle.getRegistrationNumber());
        dto.setBrand(vehicle.getBrand());
        dto.setModel(vehicle.getModel());
        dto.setYear(vehicle.getYear() != null ? vehicle.getYear().toString() : null);

        dto.setDevices(
                vehicle.getDevices() != null
                        ? vehicle.getDevices().stream()
                        .map(DeviceDto::toDto)
                        .toList()
                        : Collections.emptyList()
        );

        return dto;
    }


}
