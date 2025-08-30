package com.fleet360.api.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "abonnement_items")
public class AbonnementItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "abonnement_id", nullable = false)
    private Abonnement abonnement;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "module_id", nullable = false)
    private ModuleAbonnement moduleAbonnement;

    @NotNull
    @Column(name = "unit_price_monthly_xof", nullable = false)
    private Long unitPriceMonthlyXof;

    @NotNull
    @Column(name = "item_discount_percent", nullable = false)
    private Integer itemDiscountPercent = 0;

    @NotNull
    @Column(name = "quantity", nullable = false)
    private Integer quantity = 1;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Constructeurs
    public AbonnementItem() {}

    public AbonnementItem(Abonnement abonnement, ModuleAbonnement moduleAbonnement, Long unitPriceMonthlyXof, Integer quantity) {
        this.abonnement = abonnement;
        this.moduleAbonnement = moduleAbonnement;
        this.unitPriceMonthlyXof = unitPriceMonthlyXof;
        this.quantity = quantity;
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Abonnement getAbonnement() { return abonnement; }
    public void setAbonnement(Abonnement abonnement) { this.abonnement = abonnement; }

    public ModuleAbonnement getModule() { return moduleAbonnement; }
    public void setModule(ModuleAbonnement moduleAbonnement) { this.moduleAbonnement = moduleAbonnement; }

    public Long getUnitPriceMonthlyXof() { return unitPriceMonthlyXof; }
    public void setUnitPriceMonthlyXof(Long unitPriceMonthlyXof) { this.unitPriceMonthlyXof = unitPriceMonthlyXof; }

    public Integer getItemDiscountPercent() { return itemDiscountPercent; }
    public void setItemDiscountPercent(Integer itemDiscountPercent) { this.itemDiscountPercent = itemDiscountPercent; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Méthode utilitaire pour calculer le prix total de la ligne
    public Long getTotalPrice() {
        long basePrice = unitPriceMonthlyXof * quantity;
        if (itemDiscountPercent > 0) {
            return basePrice - (basePrice * itemDiscountPercent / 100);
        }
        return basePrice;
    }


    public long getMonthlyLineTotal() {
        long unit = unitPriceMonthlyXof == null ? 0L : unitPriceMonthlyXof;
        int qty   = quantity == null ? 1 : quantity;
        int disc  = itemDiscountPercent == null ? 0 : itemDiscountPercent;
        long gross = unit * qty;
        return Math.round(gross * (1.0 - (disc / 100.0)));
    }


}