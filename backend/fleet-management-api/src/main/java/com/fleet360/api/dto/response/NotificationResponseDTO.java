package com.fleet360.api.dto.response;


import lombok.Data;

@Data
public class NotificationResponseDTO {
    private String id;
    private String type;
    private String priority;
    private String vehicleId;
    private String title;
    private String message;
    private int daysLeft;
    private String action;
}