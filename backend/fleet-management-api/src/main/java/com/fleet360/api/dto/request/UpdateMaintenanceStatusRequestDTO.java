package com.fleet360.api.dto.request;

import lombok.Getter; import lombok.Setter;

@Getter @Setter
public class UpdateMaintenanceStatusRequestDTO {
    private String status;     // "planifiee" | "en_cours" | "terminee" | "retard"
    private Long costXof;      // optionnel au moment de “terminee”
    private String comments;   // optionnel
}