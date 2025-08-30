package com.fleet360.api.dto.request;

import lombok.Getter; import lombok.Setter;

@Getter @Setter
public class CreateMaintenanceRequestDTO {
    private String vehiculePlaque;        // venant du front
    private String type;                  // "preventive" | "curative"
    private String intervention;
    private String priorite;              // "normale" | "urgente"
    private String datePrevue;            // "YYYY-MM-DD"
    private Long technicienId;            // id du technicien (optionnel)
    private String technicienNom;         // si pas de table Technician
    private String technicienSpecialite;  // idem
    private Long coutEstime;              // XOF
    private String dureeEstimee;          // "1h","2h","3h","4h","1j","2j","3j"
    private String commentaires;
    private Long kilometrage;
}