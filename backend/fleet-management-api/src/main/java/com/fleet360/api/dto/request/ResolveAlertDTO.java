package com.fleet360.api.dto.request;


import lombok.Data;

@Data
public class ResolveAlertDTO {
    private boolean resolved;
    private String resolvedBy;
    private Boolean archived;
    // getters/setters
}
