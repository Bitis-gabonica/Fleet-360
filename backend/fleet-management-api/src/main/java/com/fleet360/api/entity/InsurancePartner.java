package com.fleet360.api.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;

@Entity
@Table(name = "insurance_partners")
@Data
public class InsurancePartner {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false, unique=true)
    private String code;                 // ex: "allianz", "axa", "cnart"
    private String name;                 // affichage
    private String logo;                 // URL ou emoji
    private Double rating;               // 0..5
    private String speciality;           // texte court
    private String coverageCsv;          // "Tous risques,Vol,Incendie"
    private String featuresCsv;          // "Télématique incluse,Assistance 24/7"
    private Long basePrice;              // en XOF
    private BigDecimal discountPotential; // 0.00 .. 1.00
    private String processingTime;       // "24h"
    private String phone;
    private String email;
    private Boolean active = true;

}