package com.fleet360.api.entity;

import jakarta.persistence.*;
import lombok.Getter; import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity @Table(name="maintenance_tasks")
@Getter @Setter
public class MaintenanceTask {

    @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name="vehicle_id", nullable=false)
    private Vehicle vehicle;

    // Si tu veux lier à une table "technician", garde technician et enlève les champs simples ci-dessous.
    private Long technicianId;
    private String technicianName;
    private String technicianSpeciality;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Type type = Type.PREVENTIVE; // PREVENTIVE / CURATIVE

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Priority priority = Priority.NORMALE; // NORMALE / URGENTE

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status = Status.PLANIFIEE; // PLANIFIEE / EN_COURS / TERMINEE / RETARD

    @Column(nullable = false)
    private String intervention; // “Vidange moteur + filtres”, etc.

    @Column(nullable = false)
    private LocalDate plannedDate;

    private Integer estimatedDurationMinutes; // 60,120,180,240,480,960...

    private Long estimatedCostXof;        // coutEstime
    private Long costXof;                 // coût final (optionnel)
    private Long mileageKm;               // kilometrage

    @Column(length = 2000)
    private String comments;

    @CreationTimestamp private LocalDateTime createdAt;
    @UpdateTimestamp private LocalDateTime updatedAt;

    public enum Type { PREVENTIVE, CURATIVE }
    public enum Priority { NORMALE, URGENTE }
    public enum Status { PLANIFIEE, EN_COURS, TERMINEE, RETARD }
}
