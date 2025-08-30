package com.fleet360.api.Mappers;

import com.fleet360.api.dto.request.DeviceDto;
import com.fleet360.api.entity.Device;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;
@Mapper
public interface DeviceMapper {

    DeviceMapper INSTANCE = Mappers.getMapper(DeviceMapper.class);
    DeviceDto toDto(Device entity);
    Device toEntity(DeviceDto dto);
}
