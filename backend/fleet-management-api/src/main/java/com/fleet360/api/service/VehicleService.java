package com.fleet360.api.service;

import com.fleet360.api.dto.response.GetAllVehiclesDto;
import com.fleet360.api.entity.Vehicle;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;


public interface VehicleService {

    Vehicle save(Vehicle vehicle);

    Page<GetAllVehiclesDto> findAllByUserId(Long userId, Pageable pageable);

    Page<GetAllVehiclesDto> findAllByUserIdAndStatus(Long userId, Vehicle.VehicleStatus status, Pageable pageable);

    Optional<Vehicle> findVehicleByIdAndUserId(Long vehicleId, Long userId);

    void deleteVehicleByIdAndUserId(Long vehicleId, Long userId);

    Optional<Vehicle> findVehicleByRegistrationNumberAndUserId(String registrationNumber, Long userId);

    List<Vehicle> findAllByUserId(Long userId);

}
