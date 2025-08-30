package com.fleet360.api.dto.request;

import lombok.Data;

@Data
public class VehicleDto {
    private String registrationNumber;
    private String brand;
    private String model;
    private String year;
    private String fuelType;

}
