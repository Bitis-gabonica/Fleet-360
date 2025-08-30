package com.fleet360.api.dto.response;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class TripDto {
    private Long id;                    // identifiant de trajet (généré ou persistant)
    private String vehicleId;           // plaque (registrationNumber)
    private String date;                // "YYYY-MM-DD"
    private String startTime;           // "HH:mm"
    private String endTime;             // "HH:mm"
    private String startLocation;       // ex "Dakar - Plateau"
    private String endLocation;         // ex "Rufisque - Zone Industrielle"
    private double distance;            // km
    private String duration;            // ex "4h 15min"
    private double maxSpeed;            // km/h
    private double avgSpeed;            // km/h
    private Double fuelConsumption;     // L (optionnel: null si non calculé)
    private int stops;                  // nombre d’arrêts >= seuil
    private List<List<Double>> route;
}
