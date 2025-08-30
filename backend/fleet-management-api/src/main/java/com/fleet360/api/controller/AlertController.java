package com.fleet360.api.controller;


import com.fleet360.api.dto.request.AcknowledgeAlertDTO;
import com.fleet360.api.dto.request.AlertFilterDTO;
import com.fleet360.api.dto.request.CreateAlertDTO;
import com.fleet360.api.dto.request.ResolveAlertDTO;
import com.fleet360.api.dto.request.UpdateAlertDTO;
import com.fleet360.api.dto.response.AlertResponseDTO;
import com.fleet360.api.dto.response.AlertStatsDTO;
import com.fleet360.api.entity.Alert;
import com.fleet360.api.service.AlertService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/alerts")
@RequiredArgsConstructor
public class AlertController {

    private final AlertService alertService;

    /**
     * Recherche paginée avec filtres
     */
    @GetMapping
    public Page<AlertResponseDTO> search(
            @RequestParam String organizationId,
            @RequestParam(required = false) Long vehicleId,
            @RequestParam(required = false) Alert.AlertType type,
            @RequestParam(required = false) Alert.Severity severity,
            @RequestParam(required = false) Boolean resolved,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate,
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "createdAt,desc") String sort
    ) {
        Sort sortObj = parseSort(sort);
        Pageable pageable = PageRequest.of(page, size, sortObj);

        AlertFilterDTO filter = new AlertFilterDTO();
        filter.setVehicleId(vehicleId);
        filter.setType(type);
        filter.setSeverity(severity);
        filter.setResolved(resolved);
        filter.setFromDate(fromDate);
        filter.setToDate(toDate);
        filter.setQ(q);
        // Si tu gères l’archivage côté liste, fixe filter.setArchived(Boolean.FALSE) pour masquer les archivées

        return alertService.getAlerts(organizationId, filter, pageable);
    }

    /**
     * Récupération d’une alerte par id
     */
    @GetMapping("/{id}")
    public AlertResponseDTO getOne(@PathVariable Long id,
                                   @RequestParam String organizationId) {
        return alertService.getAlertById(id, organizationId);
    }

    /**
     * Création d’une alerte
     */
    @PostMapping
    public ResponseEntity<AlertResponseDTO> create(@Valid @RequestBody CreateAlertDTO dto) {
        AlertResponseDTO created = alertService.createAlert(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    /**
     * Mise à jour d’une alerte
     */
    @PutMapping("/{id}")
    public AlertResponseDTO update(@PathVariable Long id,
                                   @RequestParam String organizationId,
                                   @RequestBody UpdateAlertDTO dto) {
        return alertService.updateAlert(id, organizationId, dto);
    }

    /**
     * Résolution d’une alerte
     */
    @PatchMapping("/{id}/resolve")
    public AlertResponseDTO resolve(@PathVariable Long id,
                                    @RequestParam String organizationId,
                                    @RequestBody ResolveAlertDTO dto) {
        return alertService.resolveAlert(id, organizationId, dto);
    }

    /**
     * Accusé de prise en compte (acknowledge)
     */
    @PatchMapping("/{id}/ack")
    public AlertResponseDTO acknowledge(@PathVariable Long id,
                                        @RequestParam String organizationId,
                                        @RequestBody AcknowledgeAlertDTO dto) {
        return alertService.acknowledgeAlert(id, organizationId, dto);
    }

    /**
     * Suppression d’une alerte
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id,
                                       @RequestParam String organizationId) {
        alertService.deleteAlert(id, organizationId);
        return ResponseEntity.noContent().build();
    }

    /**
     * Statistiques globales (fenêtre temporelle optionnelle)
     */
    @GetMapping("/stats")
    public AlertStatsDTO stats(@RequestParam String organizationId,
                               @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
                               @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate) {
        return alertService.getAlertStats(organizationId, fromDate, toDate);
    }

    /**
     * Export CSV avec les mêmes filtres que /GET
     */
    @GetMapping(value = "/export", produces = "text/csv")
    public ResponseEntity<byte[]> export(
            @RequestParam String organizationId,
            @RequestParam(required = false) Long vehicleId,
            @RequestParam(required = false) Alert.AlertType type,
            @RequestParam(required = false) Alert.Severity severity,
            @RequestParam(required = false) Boolean resolved,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate,
            @RequestParam(required = false) String q
    ) {
        AlertFilterDTO filter = new AlertFilterDTO();
        filter.setVehicleId(vehicleId);
        filter.setType(type);
        filter.setSeverity(severity);
        filter.setResolved(resolved);
        filter.setFromDate(fromDate);
        filter.setToDate(toDate);
        filter.setQ(q);

        String csv = alertService.exportAlertsCsv(organizationId, filter);
        byte[] bytes = csv.getBytes(StandardCharsets.UTF_8);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentDisposition(ContentDisposition.attachment().filename("alerts.csv").build());
        headers.setContentType(MediaType.TEXT_PLAIN);

        return new ResponseEntity<>(bytes, headers, HttpStatus.OK);
    }

    private Sort parseSort(String sort) {
        if (sort == null || sort.isBlank()) {
            return Sort.by(Sort.Direction.DESC, "createdAt");
        }
        String[] parts = sort.split(",");
        if (parts.length == 2) {
            return Sort.by(Sort.Direction.fromString(parts[1]), parts[0]);
        }
        return Sort.by(sort).descending();
    }
}
