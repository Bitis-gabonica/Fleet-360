package com.fleet360.api.dto.response;

import com.fleet360.api.dto.request.DeviceDto;
import com.fleet360.api.dto.request.DriverDto;
import com.fleet360.api.dto.request.VehicleDto;
import lombok.Data;

import java.util.List;
@Data
public class OnBoardingResponseDto {
    private List<VehicleDto> vehicles;
    private List<DeviceDto> devices;
    private List<DriverDto> drivers;
    private String userId;
}
