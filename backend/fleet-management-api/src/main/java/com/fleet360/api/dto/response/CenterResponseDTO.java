package com.fleet360.api.dto.response;

import com.fleet360.api.entity.TechnicalCenter;
import lombok.Data;

import java.util.Arrays;
import java.util.List;

@Data
public class CenterResponseDTO {
    private Long id; private String code; private String name; private String address;
    private double lat; private double lng; private double rating;
    private List<String> specialties; private List<String> services;
    private long price; private int duration; private String phone; private boolean certified;

    public static CenterResponseDTO of(TechnicalCenter c){
        CenterResponseDTO d = new CenterResponseDTO();
        d.id=c.getId(); d.code=c.getCode(); d.name=c.getName(); d.address=c.getAddress();
        d.lat=c.getLatitude(); d.lng=c.getLongitude(); d.rating=c.getRating();
        d.specialties = csvToList(c.getSpecialtiesCsv());
        d.services = csvToList(c.getServicesCsv());
        d.price=c.getPrice(); d.duration=c.getDuration(); d.phone=c.getPhone(); d.certified=Boolean.TRUE.equals(c.getCertified());
        return d;
    }
    private static List<String> csvToList(String csv){
        return csv==null || csv.isBlank()? List.of(): Arrays.stream(csv.split(",")).map(String::trim).toList();
    }
}