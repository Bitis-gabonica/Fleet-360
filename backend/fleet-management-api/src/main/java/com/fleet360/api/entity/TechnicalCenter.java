package com.fleet360.api.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity @Table(name = "technical_centers")
@Data
public class TechnicalCenter {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String code;           // "dakar_auto"
    private String name;
    private String address;
    private Double latitude;
    private Double longitude;
    private Double rating;         // 0..5
    private String specialtiesCsv; // "VL,PL"
    private String servicesCsv;    // "Visite,Pollution"
    private Long price;            // XOF
    private Integer duration;      // minutes
    private String phone;
    private Boolean certified = true;
}