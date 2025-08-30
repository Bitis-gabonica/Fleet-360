package com.fleet360.api.dto.response;

import com.fleet360.api.entity.Alert.AlertType;
import com.fleet360.api.entity.Alert.Severity;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class AlertResponseDTO {
    private Long id;
    private String organizationId;

    private Long vehicleId;
    private String vehicleRegistrationNumber;
    private String vehicleName;

    private Long driverId;
    private String driverName;

    private AlertType type;
    private Severity severity;

    private String title;
    private String description;

    private String valueDetected;
    private String limitValue;
    private String durationText;
    private String locationText;

    private boolean resolved;
    private LocalDateTime resolvedAt;
    private String resolvedBy;

    private boolean archived;
    private LocalDateTime createdAt;

    // getters/setters
}
