package com.fleet360.api.Mappers;

import com.fleet360.api.dto.request.AddDriverDtoRequest;
import com.fleet360.api.dto.request.DriverDto;
import com.fleet360.api.dto.response.DriverDetailsDtoResponse;
import com.fleet360.api.dto.response.DriverDtoResponse;
import com.fleet360.api.entity.Driver;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;
@Mapper
public interface DriverMapper {

    DriverMapper INSTANCE = Mappers.getMapper(DriverMapper.class);
    DriverDto toDto(Driver entity);
    Driver toEntity(DriverDto dto);

    DriverDtoResponse toDtoResponse(Driver driver);
    Driver toEntityResponse(DriverDtoResponse dto);

    DriverDetailsDtoResponse  toDtoDetails(Driver driver);
    Driver toEntityDetailsResponse(DriverDetailsDtoResponse response);

    AddDriverDtoRequest toDtoRequest(Driver driver);
    Driver toEntityAddRequest(AddDriverDtoRequest request);
    }
