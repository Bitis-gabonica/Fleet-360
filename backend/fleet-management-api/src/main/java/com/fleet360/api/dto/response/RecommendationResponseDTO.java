package com.fleet360.api.dto.response;


import lombok.Data;

@Data
public class RecommendationResponseDTO {
    private String partnerCode;
    private String partnerName;
    private String logo;
    private double rating;
    private long adjustedPrice;
    private double discountRate;
    private int drivingScore;
    private long savings;
    private double recommendationScore;
}