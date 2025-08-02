package com.fleet360.api.controller;

import com.fleet360.api.entity.Vehicle;
import com.fleet360.api.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/vehicles")
@CrossOrigin(origins = "*")
public class VehicleController {

    @Autowired
    private VehicleRepository vehicleRepository;

    /**
     * Récupérer tous les véhicules d'une organisation
     */
    @GetMapping
    public ResponseEntity<List<Vehicle>> getAllVehicles(@RequestParam String organizationId) {
        List<Vehicle> vehicles = vehicleRepository.findByOrganizationId(organizationId);
        return ResponseEntity.ok(vehicles);
    }

    /**
     * Récupérer un véhicule par son ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<Vehicle> getVehicleById(@PathVariable Long id, @RequestParam String organizationId) {
        Optional<Vehicle> vehicle = vehicleRepository.findById(id);
        if (vehicle.isPresent() && vehicle.get().getOrganizationId().equals(organizationId)) {
            return ResponseEntity.ok(vehicle.get());
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * Créer un nouveau véhicule
     */
    @PostMapping
    public ResponseEntity<Vehicle> createVehicle(@RequestBody Vehicle vehicle) {
        vehicle.setCreatedAt(LocalDateTime.now());
        vehicle.setUpdatedAt(LocalDateTime.now());
        Vehicle createdVehicle = vehicleRepository.save(vehicle);
        return ResponseEntity.ok(createdVehicle);
    }

    /**
     * Mettre à jour un véhicule
     */
    @PutMapping("/{id}")
    public ResponseEntity<Vehicle> updateVehicle(@PathVariable Long id, @RequestBody Vehicle vehicleDetails) {
        Optional<Vehicle> vehicleOpt = vehicleRepository.findById(id);
        if (vehicleOpt.isPresent()) {
            Vehicle vehicle = vehicleOpt.get();
            vehicle.setRegistrationNumber(vehicleDetails.getRegistrationNumber());
            vehicle.setBrand(vehicleDetails.getBrand());
            vehicle.setModel(vehicleDetails.getModel());
            vehicle.setYear(vehicleDetails.getYear());
            vehicle.setVin(vehicleDetails.getVin());
            vehicle.setStatus(vehicleDetails.getStatus());
            vehicle.setFuelType(vehicleDetails.getFuelType());
            vehicle.setTenantType(vehicleDetails.getTenantType());
            vehicle.setTenantId(vehicleDetails.getTenantId());
            vehicle.setUpdatedAt(LocalDateTime.now());
            Vehicle updatedVehicle = vehicleRepository.save(vehicle);
            return ResponseEntity.ok(updatedVehicle);
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * Mettre à jour le statut d'un véhicule
     */
    @PatchMapping("/{id}/status")
    public ResponseEntity<Vehicle> updateVehicleStatus(@PathVariable Long id, @RequestParam String status) {
        try {
            Vehicle.VehicleStatus vehicleStatus = Vehicle.VehicleStatus.valueOf(status.toUpperCase());
            Optional<Vehicle> vehicleOpt = vehicleRepository.findById(id);
            if (vehicleOpt.isPresent()) {
                Vehicle vehicle = vehicleOpt.get();
                vehicle.setStatus(vehicleStatus);
                vehicle.setUpdatedAt(LocalDateTime.now());
                Vehicle updatedVehicle = vehicleRepository.save(vehicle);
                return ResponseEntity.ok(updatedVehicle);
            }
            return ResponseEntity.notFound().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Supprimer un véhicule
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVehicle(@PathVariable Long id) {
        vehicleRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Récupérer les véhicules par statut
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Vehicle>> getVehiclesByStatus(@PathVariable String status, @RequestParam String organizationId) {
        try {
            Vehicle.VehicleStatus vehicleStatus = Vehicle.VehicleStatus.valueOf(status.toUpperCase());
            List<Vehicle> vehicles = vehicleRepository.findByOrganizationIdAndStatus(organizationId, vehicleStatus);
            return ResponseEntity.ok(vehicles);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Récupérer les véhicules par type de tenant
     */
    @GetMapping("/tenant-type/{tenantType}")
    public ResponseEntity<List<Vehicle>> getVehiclesByTenantType(@PathVariable String tenantType, @RequestParam String organizationId) {
        try {
            Vehicle.TenantType type = Vehicle.TenantType.valueOf(tenantType.toUpperCase());
            List<Vehicle> vehicles = vehicleRepository.findByOrganizationIdAndTenantType(organizationId, type);
            return ResponseEntity.ok(vehicles);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /**
     * Compter les véhicules d'une organisation
     */
    @GetMapping("/count")
    public ResponseEntity<Long> countVehicles(@RequestParam String organizationId) {
        long count = vehicleRepository.countByOrganizationId(organizationId);
        return ResponseEntity.ok(count);
    }

    /**
     * Compter les véhicules par statut
     */
    @GetMapping("/count/status/{status}")
    public ResponseEntity<Long> countVehiclesByStatus(@PathVariable String status, @RequestParam String organizationId) {
        try {
            Vehicle.VehicleStatus vehicleStatus = Vehicle.VehicleStatus.valueOf(status.toUpperCase());
            long count = vehicleRepository.countByOrganizationIdAndStatus(organizationId, vehicleStatus);
            return ResponseEntity.ok(count);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }
} 