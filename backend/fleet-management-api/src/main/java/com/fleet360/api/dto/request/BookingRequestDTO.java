package com.fleet360.api.dto.request;

import lombok.Data;
import java.time.LocalDate;

@Data
public class BookingRequestDTO {
    private Long vehicleId;
    private Long centerId;
    private LocalDate date; // créneau choisi
}