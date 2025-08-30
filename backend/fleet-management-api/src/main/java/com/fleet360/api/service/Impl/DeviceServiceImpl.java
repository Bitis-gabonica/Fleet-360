package com.fleet360.api.service.Impl;

import com.fleet360.api.entity.Device;
import com.fleet360.api.repository.DeviceRepository;
import com.fleet360.api.service.DeviceService;
import org.springframework.stereotype.Service;

@Service
public class DeviceServiceImpl implements DeviceService {

    private final DeviceRepository deviceRepository;

    public DeviceServiceImpl(DeviceRepository deviceRepository) {
        this.deviceRepository = deviceRepository;
    }
    @Override
    public Device save(Device device) {
        return deviceRepository.save(device);
    }

}
