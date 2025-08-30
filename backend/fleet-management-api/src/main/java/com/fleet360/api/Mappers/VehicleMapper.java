package com.fleet360.api.Mappers;

import com.fleet360.api.dto.request.VehicleDto;
import com.fleet360.api.dto.response.GetAllVehiclesDto;
import com.fleet360.api.dto.response.MonitoringGpsDtoResponse;
import com.fleet360.api.dto.response.VehicleResponseDto;
import com.fleet360.api.entity.Vehicle;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

@Mapper
public interface VehicleMapper {

    VehicleMapper INSTANCE = Mappers.getMapper(VehicleMapper.class);

    Vehicle toEntity(VehicleDto dto);

    VehicleDto toDto(Vehicle entity);

    VehicleResponseDto toResponseDto(Vehicle vehicle);

    Vehicle toEntityMonitoring(MonitoringGpsDtoResponse monitoringGpsDtoResponse);

    MonitoringGpsDtoResponse toMonitoringGpsDtoResponse(Vehicle vehicle);

}
