package com.fleet360.api.Mappers;

import com.fleet360.api.dto.response.AlertResponseDTO;
import com.fleet360.api.entity.Alert;
import org.mapstruct.*;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface AlertMapper {
    AlertMapper INSTANCE = Mappers.getMapper(AlertMapper.class);

    @Mapping(target = "vehicleId", source = "vehicle.id")
    @Mapping(target = "vehicleRegistrationNumber", source = "vehicle.registrationNumber")
    @Mapping(target = "vehicleName", expression = "java(alert.getVehicle() == null ? null : (alert.getVehicle().getBrand() == null ? \"\" : alert.getVehicle().getBrand()) + (alert.getVehicle().getModel() == null ? \"\" : \" \" + alert.getVehicle().getModel()))")
    @Mapping(target = "driverId", source = "driver.id")
    @Mapping(target = "driverName", expression = "java(alert.getDriver() == null ? null : alert.getDriver().getFirstName() + \" \" + alert.getDriver().getLastName())")
    AlertResponseDTO toResponse(Alert alert);
}