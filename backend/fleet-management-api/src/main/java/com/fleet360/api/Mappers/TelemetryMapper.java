package com.fleet360.api.Mappers;

import com.fleet360.api.dto.response.TelemetryDtoResponse;
import com.fleet360.api.entity.Telemetry;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;
@Mapper
public interface TelemetryMapper {

    TelemetryMapper INSTANCE = Mappers.getMapper(TelemetryMapper.class);

    TelemetryDtoResponse toDto(Telemetry entity);
    Telemetry fromDto(TelemetryDtoResponse dto);
}
