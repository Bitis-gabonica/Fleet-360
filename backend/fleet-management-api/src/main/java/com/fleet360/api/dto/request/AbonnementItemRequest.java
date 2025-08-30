package com.fleet360.api.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class AbonnementItemRequest {
    @NotNull(message = "L'ID du module est obligatoire")
    @Positive(message = "L'ID du module doit être positif")
    private Long moduleId;

    @NotNull(message = "La quantité est obligatoire")
    @Positive(message = "La quantité doit être positive")
    private Integer quantity = 1;

    private Integer itemDiscountPercent = 0;

    // Constructeurs
    public AbonnementItemRequest() {}

    public AbonnementItemRequest(Long moduleId, Integer quantity) {
        this.moduleId = moduleId;
        this.quantity = quantity;
    }

    // Getters et Setters
    public Long getModuleId() { return moduleId; }
    public void setModuleId(Long moduleId) { this.moduleId = moduleId; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public Integer getItemDiscountPercent() { return itemDiscountPercent; }
    public void setItemDiscountPercent(Integer itemDiscountPercent) { this.itemDiscountPercent = itemDiscountPercent; }





}
