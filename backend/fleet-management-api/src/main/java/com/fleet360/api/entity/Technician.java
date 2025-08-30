package com.fleet360.api.entity;

import jakarta.persistence.*;
import lombok.Getter; import lombok.Setter;

@Entity @Table(name="technicians")
@Getter @Setter
public class Technician {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String speciality;
    private String phone;
    private String email;
    private Double rating;           // ex: 4.7
    private Integer interventions;   // nb interventions
    @Enumerated(EnumType.STRING)
    private Status status = Status.DISPONIBLE; // DISPONIBLE / EN_INTERVENTION / REPOS

    public enum Status { DISPONIBLE, EN_INTERVENTION, REPOS }
}