package com.fleet360.api.dto.request;

import com.fleet360.api.entity.Driver;
import com.fleet360.api.entity.Vehicle;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class AddDriverDtoRequest {

    private String firstName;
    private String lastName;
    private String email;
    private String phoneNumber;
    private String licenseNumber;
    private String licenseType;
    private LocalDate licenseExpiryDate;
    private LocalDate dateOfBirth;
    private String address;
    private String emergencyContact;
    private LocalDate hireDate;

}
