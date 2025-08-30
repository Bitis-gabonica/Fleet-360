package com.fleet360.api.dto.request;

import lombok.Data;

import java.util.List;

@Data
public class OnBoardingDtoRequest {
    private List<VehicleDto> vehicles;
    private List<DeviceDto> devices;
    private List<DriverDto> drivers;
    private List<SensorDto> sensors;
}
