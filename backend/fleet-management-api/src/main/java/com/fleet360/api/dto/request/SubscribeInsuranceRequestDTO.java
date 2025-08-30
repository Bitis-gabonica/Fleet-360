package com.fleet360.api.dto.request;

import lombok.Data;

@Data
public class SubscribeInsuranceRequestDTO {
    private Long vehicleId;
    private String partnerCode;
}