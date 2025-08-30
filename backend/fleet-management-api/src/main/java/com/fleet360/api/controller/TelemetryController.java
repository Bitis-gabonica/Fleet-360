package com.fleet360.api.controller;

import com.fleet360.api.dto.response.TripDto;
import com.fleet360.api.entity.User;
import com.fleet360.api.entity.Vehicle;
import com.fleet360.api.service.TripService;
import com.fleet360.api.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/telemetries")
@RequiredArgsConstructor
public class TelemetryController {

    private final VehicleService vehicleService;
    private final TripService tripService;

    // Un véhicule précis
    @GetMapping("/{vehicleId}/history")
    public ResponseEntity<List<TripDto>> getDailyTripsForVehicle(
            @PathVariable Long vehicleId,
            @RequestParam String date, // "YYYY-MM-DD"
            @AuthenticationPrincipal User user) {

        Vehicle v = vehicleService.findVehicleByIdAndUserId(vehicleId, user.getId()).orElseThrow(null);
        var day = LocalDate.parse(date);
        var trips = tripService.findDailyTripsForVehicle(v, day);
        return new ResponseEntity<>(trips, HttpStatus.OK);
    }

    // Tous les véhicules de l’utilisateur
    @GetMapping("/history")
    public ResponseEntity<List<TripDto>> getDailyTripsForAllVehicles(
            @RequestParam String date,
            @AuthenticationPrincipal User user) {

        var day = LocalDate.parse(date);
        List<Vehicle> vehicles = vehicleService.findAllByUserId(user.getId());
        List<TripDto> all = new ArrayList<>();
        for (Vehicle v : vehicles) {
            all.addAll(tripService.findDailyTripsForVehicle(v, day));
        }
        return new ResponseEntity<>(all, HttpStatus.OK);
    }
}
