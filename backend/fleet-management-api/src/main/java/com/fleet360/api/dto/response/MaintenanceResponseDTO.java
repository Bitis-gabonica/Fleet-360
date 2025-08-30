package com.fleet360.api.dto.response;

import com.fleet360.api.entity.MaintenanceTask;
import lombok.Getter; import lombok.Setter;

@Getter @Setter
public class MaintenanceResponseDTO {
    private Long id;
    private String vehicule;      // plaque
    private String marque;
    private String modele;
    private String intervention;
    private String type;          // preventive/curative
    private String statut;        // planifiee/en_cours/terminee/retard
    private String priorite;      // normale/urgente
    private String datePrevue;    // ISO
    private String technicien;
    private String technicienSpecialite;
    private String dureeEstimee;  // label
    private Long cout;            // cost or estimated
    private Long kilometrage;
    private String commentaires;

    public static MaintenanceResponseDTO of(MaintenanceTask t) {
        MaintenanceResponseDTO dto = new MaintenanceResponseDTO();
        dto.setId(t.getId());
        dto.setVehicule(t.getVehicle().getRegistrationNumber());
        dto.setMarque(t.getVehicle().getBrand());
        dto.setModele(t.getVehicle().getModel());
        dto.setIntervention(t.getIntervention());
        dto.setType(t.getType().name().toLowerCase()); // front attend lowercase
        dto.setStatut(t.getStatus().name().toLowerCase());
        dto.setPriorite(t.getPriority().name().toLowerCase());
        dto.setDatePrevue(t.getPlannedDate() == null ? null : t.getPlannedDate().toString());
        dto.setTechnicien(t.getTechnicianName());
        dto.setTechnicienSpecialite(t.getTechnicianSpeciality());
        dto.setDureeEstimee(durationLabel(t.getEstimatedDurationMinutes()));
        dto.setCout(t.getCostXof() != null ? t.getCostXof() : t.getEstimatedCostXof());
        dto.setKilometrage(t.getMileageKm());
        dto.setCommentaires(t.getComments());
        return dto;
    }

    private static String durationLabel(Integer minutes) {
        if (minutes == null) return null;
        return switch (minutes) {
            case 60 -> "1h";
            case 120 -> "2h";
            case 180 -> "3h";
            case 240 -> "4h";
            case 480 -> "1j";
            case 960 -> "2j";
            case 1440 -> "3j";
            default -> minutes + "min";
        };
    }
}
