package com.fleet360.api.dto.response;


import lombok.Data;

@Data
public class AbonnementItemResponse {
    private Long moduleId;
    private String moduleCode;
    private Integer quantity;
    private Long unitPriceMonthlyXof;
    private Integer itemDiscountPercent;
    private Long totalPrice;

    public AbonnementItemResponse() {}

    public AbonnementItemResponse(com.fleet360.api.entity.AbonnementItem item) {
        this.moduleId = item.getModule().getId();
        this.moduleCode = item.getModule().getCode().name();
        this.quantity = item.getQuantity();
        this.unitPriceMonthlyXof = item.getUnitPriceMonthlyXof();
        this.itemDiscountPercent = item.getItemDiscountPercent();
        this.totalPrice = item.getTotalPrice();
    }

    // Getters et Setters
    public Long getModuleId() { return moduleId; }
    public void setModuleId(Long moduleId) { this.moduleId = moduleId; }

    public String getModuleCode() { return moduleCode; }
    public void setModuleCode(String moduleCode) { this.moduleCode = moduleCode; }


    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public Long getUnitPriceMonthlyXof() { return unitPriceMonthlyXof; }
    public void setUnitPriceMonthlyXof(Long unitPriceMonthlyXof) { this.unitPriceMonthlyXof = unitPriceMonthlyXof; }

    public Integer getItemDiscountPercent() { return itemDiscountPercent; }
    public void setItemDiscountPercent(Integer itemDiscountPercent) { this.itemDiscountPercent = itemDiscountPercent; }

    public Long getTotalPrice() { return totalPrice; }
    public void setTotalPrice(Long totalPrice) { this.totalPrice = totalPrice; }







}
