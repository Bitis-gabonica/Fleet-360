package com.fleet360.api.dto.request;

import com.fleet360.api.entity.Driver;
import lombok.Data;

@Data
public class DriverDto {
    private String name;
    private String phone;
    private String license;
    private String email;

    public static Driver toEntity(DriverDto dto) {
        if (dto == null) return null;

        Driver driver = new Driver();
        driver.setFirstName(dto.getName());
        driver.setPhoneNumber(dto.getPhone());
        driver.setLicenseNumber(dto.getLicense());
        driver.setEmail(dto.getEmail());
        return driver;
    }

    public static DriverDto toDto(Driver driver) {
        if (driver == null) return null;

        DriverDto dto = new DriverDto();
        dto.setName(driver.getFirstName());
        dto.setPhone(driver.getPhoneNumber());
        dto.setLicense(driver.getLicenseNumber());
        dto.setEmail(driver.getEmail());
        return dto;
    }
}
