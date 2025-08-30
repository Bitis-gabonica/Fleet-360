package com.fleet360.api.dto.response;

import com.fleet360.api.entity.TechnicalVisit;
import lombok.Data;

import java.time.LocalDate;

@Data
public class TechnicalVisitResponseDTO {
    private Long id; private Long vehicleId; private String vehicleRegistration;
    private String status; private String centerName;
    private LocalDate lastVisit; private LocalDate nextDue; private LocalDate scheduledDate;
    private String certificateNumber; private boolean valid;

    public static TechnicalVisitResponseDTO of(TechnicalVisit v){
        TechnicalVisitResponseDTO d = new TechnicalVisitResponseDTO();
        d.id=v.getId(); d.vehicleId=v.getVehicle().getId(); d.vehicleRegistration=v.getVehicle().getRegistrationNumber();
        d.status=v.getStatus().name();
        d.centerName = v.getCenter()==null? null : v.getCenter().getName();
        d.lastVisit=v.getLastVisit(); d.nextDue=v.getNextDue(); d.scheduledDate=v.getScheduledDate();
        d.certificateNumber=v.getCertificateNumber(); d.valid=Boolean.TRUE.equals(v.getValid());
        return d;
    }
}