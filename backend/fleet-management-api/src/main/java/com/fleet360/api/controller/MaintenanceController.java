package com.fleet360.api.controller;

import com.fleet360.api.dto.request.CreateMaintenanceRequestDTO;
import com.fleet360.api.dto.request.UpdateMaintenanceStatusRequestDTO;
import com.fleet360.api.dto.response.MaintenanceResponseDTO;
import com.fleet360.api.dto.response.MaintenanceStatsResponseDTO;
import com.fleet360.api.dto.response.TechnicianResponseDTO;
import com.fleet360.api.entity.User;
import com.fleet360.api.service.MaintenanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
@RequiredArgsConstructor
public class MaintenanceController {

    private final MaintenanceService service;

    // Stats (cards en haut)
    @GetMapping("/stats")
    public ResponseEntity<MaintenanceStatsResponseDTO> stats(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(service.getStats(user.getId()));
    }

    // Techniciens (onglet techniciens)
    @GetMapping("/technicians")
    public ResponseEntity<List<TechnicianResponseDTO>> technicians() {
        return ResponseEntity.ok(service.listTechnicians());
    }

    // Planning (table principale avec filtres)
    @GetMapping("/records")
    public ResponseEntity<List<MaintenanceResponseDTO>> listPlanning(
            @AuthenticationPrincipal User user,
            @RequestParam(required = false) String q,
            @RequestParam(required = false, defaultValue = "tous") String status,
            @RequestParam(required = false, defaultValue = "tous") String priority
    ) {
        return ResponseEntity.ok(service.listPlanning(user.getId(), q, status, priority));
    }

    // Historique (onglet historique)
    @GetMapping("/history")
    public ResponseEntity<List<MaintenanceResponseDTO>> history(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(service.listHistory(user.getId()));
    }

    // Programmer (modal)
    @PostMapping("/records")
    public ResponseEntity<MaintenanceResponseDTO> create(
            @RequestBody CreateMaintenanceRequestDTO req,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.create(req, user.getId()));
    }

    // Démarrer
    @PatchMapping("/records/{id}/start")
    public ResponseEntity<MaintenanceResponseDTO> start(
            @PathVariable Long id,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.start(id, user.getId()));
    }

    // Terminer (+ coût réel, commentaires)
    @PatchMapping("/records/{id}/complete")
    public ResponseEntity<MaintenanceResponseDTO> complete(
            @PathVariable Long id,
            @RequestBody UpdateMaintenanceStatusRequestDTO req,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.complete(id, req, user.getId()));
    }
}
