package com.fleet360.api.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "abonnements")
public class Abonnement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "organization_id", length = 128)
    private String organizationId;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vehicle_id", nullable = false)
    private Vehicle vehicle;

    // Relation bidirectionnelle avec AbonnementItem
    @OneToMany(mappedBy = "abonnement", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<AbonnementItem> abonnementItems = new ArrayList<>();

    @NotNull
    @Column(name = "prix_mensuel", nullable = false)
    private Long prixMensuel;

    @Column(name = "reduction")
    private Float reduction;

    @NotNull
    @Column(name = "start_at", nullable = false)
    private LocalDateTime startAt;

    @NotNull
    @Column(name = "end_at", nullable = false)
    private LocalDateTime endAt;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 16)
    private Status status = Status.PENDING;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Constructeurs
    public Abonnement() {}

    public Abonnement(Vehicle vehicle, Long prixMensuel, LocalDateTime startAt, LocalDateTime endAt) {
        this.vehicle = vehicle;
        this.prixMensuel = prixMensuel;
        this.startAt = startAt;
        this.endAt = endAt;
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getOrganizationId() { return organizationId; }
    public void setOrganizationId(String organizationId) { this.organizationId = organizationId; }

    public Vehicle getVehicle() { return vehicle; }
    public void setVehicle(Vehicle vehicle) { this.vehicle = vehicle; }

    public List<AbonnementItem> getAbonnementItems() { return abonnementItems; }
    public void setAbonnementItems(List<AbonnementItem> abonnementItems) { this.abonnementItems = abonnementItems; }

    public Long getPrixMensuel() { return prixMensuel; }
    public void setPrixMensuel(Long prixMensuel) { this.prixMensuel = prixMensuel; }

    public Float getReduction() { return reduction; }
    public void setReduction(Float reduction) { this.reduction = reduction; }

    public LocalDateTime getStartAt() { return startAt; }
    public void setStartAt(LocalDateTime startAt) { this.startAt = startAt; }

    public LocalDateTime getEndAt() { return endAt; }
    public void setEndAt(LocalDateTime endAt) { this.endAt = endAt; }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Méthodes utilitaires
    public void addAbonnementItem(AbonnementItem item) {
        abonnementItems.add(item);
        item.setAbonnement(this);
    }

    public void removeAbonnementItem(AbonnementItem item) {
        abonnementItems.remove(item);
        item.setAbonnement(null);
    }

    public enum Status {
        ACTIVE, EXPIRED, CANCELED, PENDING
    }
}