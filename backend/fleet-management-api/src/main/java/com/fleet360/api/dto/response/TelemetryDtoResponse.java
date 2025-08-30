package com.fleet360.api.dto.response;

import lombok.Data;

import java.time.LocalDateTime;
@Data
public class TelemetryDtoResponse {

    private Long id;
    private Double latitude;
    private Double longitude;
    private Double altitude;
    private Double speed;
    private Double heading;
    private Double fuelLevel;
    private Integer engineRpm;
    private Double engineTemperature;
    private Double batteryVoltage;
    private Long odometer;
    private Boolean ignitionStatus;
    private String doorStatus;
    private String rawData;
    private LocalDateTime timestamp;
}
