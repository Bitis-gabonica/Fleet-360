package com.fleet360.api.dto.response;

import com.fleet360.api.entity.Driver;
import com.fleet360.api.entity.Vehicle;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class DriverDetailsDtoResponse {

    private Long id;
    private String firstName;
    private String lastName;
    private float rating;
    private String email;
    private String phoneNumber;
    private String licenseNumber;
    private String licenseType;
    private LocalDate licenseExpiryDate;
    private LocalDate dateOfBirth;
    private String address;
    private String emergencyContact;
    private Driver.DriverStatus status = Driver.DriverStatus.ACTIVE;
    private LocalDate hireDate;
    private Boolean isAvailable = true;
    private String currentLocation;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Vehicle vehicle;







}
