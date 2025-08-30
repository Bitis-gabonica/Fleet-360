package com.fleet360.api.service.Impl;

import com.fleet360.api.dto.request.DriverDto;
import com.fleet360.api.entity.Driver;
import com.fleet360.api.repository.DriverRepository;
import com.fleet360.api.service.DriverService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class DriverServiceImpl implements DriverService {

    private final DriverRepository driverRepository;

    @Override
    public Driver save(Driver driver) {
        return driverRepository.save(driver);
    }

    @Override
    public Page<Driver> getDriversByUserId(Long userId, Pageable pageable) {
        return driverRepository.getAllDriversByUserId(userId, pageable);
    }

    @Override
    public Page<Driver> getDriversByStatusAndUserId(Driver.DriverStatus status, Pageable pageable, Long userId) {
        return driverRepository.getAllByUserIdAndStatus(userId, status, pageable);
    }

    @Override
    public Optional<Driver> findDriverByIdAndUserId(Long id, Long userId) {
        return driverRepository.findDriverByIdAndUserId(id, userId);
    }

    @Override
    public void deleteDriverByIdAndUserId(Long id, Long userId) {
         driverRepository.deleteDriverByIdAndUserId(id, userId);
    }

    @Override
    public Driver AddCourseToDriver(Long userId, Driver driver) {
        return driverRepository.save(driver);
    }


}
