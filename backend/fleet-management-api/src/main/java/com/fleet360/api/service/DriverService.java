package com.fleet360.api.service;

import com.fleet360.api.entity.Driver;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.Optional;

public interface DriverService {


    Driver save(Driver driver);

    Page<Driver> getDriversByUserId(Long userId, Pageable pageable);

    Page<Driver> getDriversByStatusAndUserId(Driver.DriverStatus status, Pageable pageable, Long userId);

    Optional<Driver> findDriverByIdAndUserId(Long id, Long userId);

    void deleteDriverByIdAndUserId(Long id, Long userId);

     Driver AddCourseToDriver(Long userId, Driver driver);
}