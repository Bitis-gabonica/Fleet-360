package com.fleet360.api.dto.response;

import com.fleet360.api.entity.InsurancePartner;
import lombok.Data;

import java.util.Arrays;
import java.util.List;

@Data
public class PartnerResponseDTO {
    private Long id; private String code; private String name; private String logo;
    private Double rating; private String speciality; private Long basePrice;
    private Double discountPotential; private String processingTime;
    private String phone; private String email;
    private List<String> coverage; private List<String> features;

    public static PartnerResponseDTO of(InsurancePartner p){
        PartnerResponseDTO d = new PartnerResponseDTO();
        d.id = p.getId(); d.code = p.getCode(); d.name = p.getName(); d.logo = p.getLogo();
        d.rating = p.getRating(); d.speciality = p.getSpeciality(); d.basePrice = p.getBasePrice();
        d.discountPotential = p.getDiscountPotential()==null?0.0:p.getDiscountPotential().doubleValue();
        d.processingTime = p.getProcessingTime(); d.phone=p.getPhone(); d.email=p.getEmail();
        d.coverage = csvToList(p.getCoverageCsv()); d.features = csvToList(p.getFeaturesCsv());
        return d;
    }
    private static List<String> csvToList(String csv){
        return csv==null || csv.isBlank()? List.of(): Arrays.stream(csv.split(",")).map(String::trim).toList();
    }
}