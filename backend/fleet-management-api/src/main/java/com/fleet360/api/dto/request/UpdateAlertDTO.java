package com.fleet360.api.dto.request;



import lombok.Data;

@Data
public class UpdateAlertDTO {
    private String title;
    private String description;
    private String valueDetected;
    private String limitValue;
    private String durationText;
    private String locationText;
    private Boolean archived;
    // getters/setters
}
