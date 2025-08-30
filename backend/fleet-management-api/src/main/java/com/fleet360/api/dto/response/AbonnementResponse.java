package com.fleet360.api.dto.response;

import com.fleet360.api.entity.Abonnement;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Data
public class AbonnementResponse {

    private Long id;
    private Long vehicleId;
    private String vehicleRegistrationNumber;
    private Long prixMensuel;
    private Float reduction;
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    private Abonnement.Status status;
    private List<AbonnementItemResponse> items;
    private LocalDateTime createdAt;

    // Constructeurs
    public AbonnementResponse() {}

    public AbonnementResponse(Abonnement abonnement) {
        this.id = abonnement.getId();
        this.vehicleId = abonnement.getVehicle().getId();
        this.vehicleRegistrationNumber = abonnement.getVehicle().getRegistrationNumber();
        this.prixMensuel = abonnement.getPrixMensuel();
        this.reduction = abonnement.getReduction();
        this.startAt = abonnement.getStartAt();
        this.endAt = abonnement.getEndAt();
        this.status = abonnement.getStatus();
        this.createdAt = abonnement.getCreatedAt();
        this.items = abonnement.getAbonnementItems().stream()
                .map(AbonnementItemResponse::new)
                .collect(Collectors.toList());
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getVehicleId() { return vehicleId; }
    public void setVehicleId(Long vehicleId) { this.vehicleId = vehicleId; }

    public String getVehicleRegistrationNumber() { return vehicleRegistrationNumber; }
    public void setVehicleRegistrationNumber(String vehicleRegistrationNumber) { this.vehicleRegistrationNumber = vehicleRegistrationNumber; }

    public Long getPrixMensuel() { return prixMensuel; }
    public void setPrixMensuel(Long prixMensuel) { this.prixMensuel = prixMensuel; }

    public Float getReduction() { return reduction; }
    public void setReduction(Float reduction) { this.reduction = reduction; }

    public LocalDateTime getStartAt() { return startAt; }
    public void setStartAt(LocalDateTime startAt) { this.startAt = startAt; }

    public LocalDateTime getEndAt() { return endAt; }
    public void setEndAt(LocalDateTime endAt) { this.endAt = endAt; }

    public Abonnement.Status getStatus() { return status; }
    public void setStatus(Abonnement.Status status) { this.status = status; }

    public List<AbonnementItemResponse> getItems() { return items; }
    public void setItems(List<AbonnementItemResponse> items) { this.items = items; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }






}
