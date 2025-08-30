package com.fleet360.api.dto.request;

import com.fleet360.api.entity.Device;
import com.fleet360.api.entity.Vehicle;
import lombok.Data;

@Data
public class DeviceDto {

        private String imei;
        private Device.DeviceType type;



        public static Device toEntity(DeviceDto deviceDto){
            Device device = new Device();
            device.setImei(deviceDto.getImei());
            device.setType(deviceDto.getType());
            return device;


        }


    public static DeviceDto toDto(Device device) {

        DeviceDto dto = new DeviceDto();
        dto.setImei(device.getImei());
        dto.setType(device.getType());

        return dto;


    }
}
