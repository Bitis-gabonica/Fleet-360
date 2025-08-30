package com.fleet360.api.dto.response;

import com.fleet360.api.entity.Technician;
import lombok.Getter; import lombok.Setter;

@Getter @Setter
public class TechnicianResponseDTO {
    private Long id;
    private String prenom;
    private String nom;
    private String specialite;
    private String telephone;
    private String email;
    private Double note;
    private Integer interventions;
    private String statut;

    public static TechnicianResponseDTO of(Technician t) {
        TechnicianResponseDTO dto = new TechnicianResponseDTO();
        dto.setId(t.getId());
        dto.setPrenom(t.getFirstName());
        dto.setNom(t.getLastName());
        dto.setSpecialite(t.getSpeciality());
        dto.setTelephone(t.getPhone());
        dto.setEmail(t.getEmail());
        dto.setNote(t.getRating());
        dto.setInterventions(t.getInterventions());
        dto.setStatut(t.getStatus().name().toLowerCase());
        return dto;
    }
}
