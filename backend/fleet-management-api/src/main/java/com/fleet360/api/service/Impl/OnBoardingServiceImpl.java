package com.fleet360.api.service.Impl;

import com.fleet360.api.dto.request.DeviceDto;
import com.fleet360.api.dto.request.DriverDto;
import com.fleet360.api.dto.request.OnBoardingDtoRequest;
import com.fleet360.api.dto.request.VehicleDto;
import com.fleet360.api.dto.response.OnBoardingResponseDto;
import com.fleet360.api.entity.Device;
import com.fleet360.api.entity.Driver;
import com.fleet360.api.entity.User;
import com.fleet360.api.entity.Vehicle;
import com.fleet360.api.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OnBoardingServiceImpl implements OnBoardingService {


    private final UserService userService;
    private final VehicleService vehicleService;
    private final DeviceService deviceService;
    private final DriverService driverService;
    @Override
    public OnBoardingResponseDto processOnBoarding(OnBoardingDtoRequest request, String userId) {

        User user=userService.findByClerkUserId(userId).orElse(null);
        List<VehicleDto> vehicles = request.getVehicles();
        List<DeviceDto> devices = request.getDevices();
        List<DriverDto> drivers = request.getDrivers();

        for (VehicleDto vehicleDto : vehicles) {
            Vehicle vehicle=new Vehicle();
            vehicle.setYear(vehicleDto.getYear());
            vehicle.setModel(vehicleDto.getModel());
            vehicle.setBrand(vehicleDto.getBrand());
            vehicle.setRegistrationNumber(vehicleDto.getRegistrationNumber());
            vehicle.setUser(user);
           // vehicle.setOrganizationId(user.getOrganizationId());
            vehicle.setOrganizationId("vdklsdnv");
            vehicle.setCreatedAt(LocalDateTime.now());
            vehicle.setUpdatedAt(LocalDateTime.now());
          vehicle.setFuelType(Vehicle.FuelType.DIESEL);

            vehicleService.save(vehicle);
        }

        for (DeviceDto deviceDto : devices) {

            Device device=deviceDto.toEntity(deviceDto);
            deviceService.save(device);
        }

        for (DriverDto driverDto : drivers) {
            Driver driver=driverDto.toEntity(driverDto);
            driverService.save(driver);
        }

        OnBoardingResponseDto responseDto = new OnBoardingResponseDto();
        responseDto.setDrivers(drivers);
        responseDto.setVehicles(vehicles);
        responseDto.setDevices(devices);
        responseDto.setUserId(userId);

        return responseDto;
    }
}
