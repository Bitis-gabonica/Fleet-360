package com.fleet360.api.dto.request;

import com.fleet360.api.entity.Alert.AlertType;
import com.fleet360.api.entity.Alert.Severity;
import lombok.Data;

import java.time.LocalDate;

@Data
public class AlertFilterDTO {
    private Long vehicleId;
    private AlertType type;
    private Severity severity;
    private Boolean resolved;
    private LocalDate fromDate;
    private LocalDate toDate;
    private String q;
    private Boolean archived;
}