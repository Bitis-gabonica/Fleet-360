package com.fleet360.api.service.Impl;

import com.fleet360.api.dto.response.GetAllVehiclesDto;
import com.fleet360.api.entity.Vehicle;
import com.fleet360.api.repository.VehicleRepository;
import com.fleet360.api.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class VehicleServiceImpl implements VehicleService {

    private final VehicleRepository vehicleRepository;

    public VehicleServiceImpl(VehicleRepository vehicleRepository) {
        this.vehicleRepository = vehicleRepository;
    }



    @Override
    public Vehicle save(Vehicle vehicle) {
        return vehicleRepository.save(vehicle);
    }

    @Override
    public Page<GetAllVehiclesDto> findAllByUserId(Long userId, Pageable pageable) {
        return vehicleRepository.getAllByUserId(userId, pageable)
                .map(GetAllVehiclesDto::fromEntity);
    }

    @Override
    public Page<GetAllVehiclesDto> findAllByUserIdAndStatus(Long userId, Vehicle.VehicleStatus status, Pageable pageable) {
        return vehicleRepository.getAllByUserIdAndStatus(userId, status, pageable).map(GetAllVehiclesDto::fromEntity);
    }

    @Override
    public Optional<Vehicle> findVehicleByIdAndUserId(Long vehicleId, Long userId) {
        return vehicleRepository.findVehicleByIdAndUserId(vehicleId, userId);
    }

    @Override
    public void deleteVehicleByIdAndUserId(Long vehicleId, Long userId) {
        vehicleRepository.deleteVehicleByIdAndUserId(vehicleId, userId);

    }

    @Override
    public Optional<Vehicle> findVehicleByRegistrationNumberAndUserId(String registrationNumber, Long userId) {
        return vehicleRepository.findVehicleByUserIdAndRegistrationNumber(userId, registrationNumber);
    }

    @Override
    public List<Vehicle> findAllByUserId(Long userId) {
        return vehicleRepository.findAllByUserId(userId);
    }




}
