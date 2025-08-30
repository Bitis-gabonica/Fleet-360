package com.fleet360.api.dto.response;

import com.fleet360.api.entity.InsurancePolicy;
import lombok.Data;

import java.time.LocalDate;

@Data
public class InsurancePolicyResponseDTO {
    private Long id; private Long vehicleId; private String vehicleRegistration;
    private String partnerName; private String partnerCode; private String policyNumber;
    private LocalDate startDate; private LocalDate expirationDate;
    private Long premium; private String coverageType;
    private Integer drivingScore; private Integer claimsHistory;
    private String status;

    public static InsurancePolicyResponseDTO of(InsurancePolicy p){
        InsurancePolicyResponseDTO d = new InsurancePolicyResponseDTO();
        d.id=p.getId(); d.vehicleId=p.getVehicle().getId();
        d.vehicleRegistration=p.getVehicle().getRegistrationNumber();
        d.partnerName=p.getPartner().getName(); d.partnerCode=p.getPartner().getCode();
        d.policyNumber=p.getPolicyNumber();
        d.startDate=p.getStartDate(); d.expirationDate=p.getExpirationDate();
        d.premium=p.getPremium(); d.coverageType=p.getCoverageType();
        d.drivingScore=p.getDrivingScore(); d.claimsHistory=p.getClaimsHistory();
        d.status=p.getStatus().name();
        return d;
    }
}