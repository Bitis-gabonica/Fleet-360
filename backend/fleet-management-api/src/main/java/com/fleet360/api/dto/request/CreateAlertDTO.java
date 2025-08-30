package com.fleet360.api.dto.request;

import com.fleet360.api.entity.Alert.AlertType;
import com.fleet360.api.entity.Alert.Severity;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import lombok.Data;

@Data
public class CreateAlertDTO {
    @NotBlank
    private String organizationId;
    @NotNull
    private Long vehicleId;
    private Long driverId;

    @NotNull
    private AlertType type;
    @NotNull
    private Severity severity;

    @NotBlank
    private String title;
    private String description;
    private String valueDetected;
    private String limitValue;
    private String durationText;
    private String locationText;

    // getters/setters
}
