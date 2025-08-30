package com.fleet360.api.controller;

import com.fleet360.api.dto.request.BookingRequestDTO;
import com.fleet360.api.dto.request.SubscribeInsuranceRequestDTO;
import com.fleet360.api.dto.response.*;
import com.fleet360.api.entity.User;
import com.fleet360.api.service.ServiceAssurances;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@RequiredArgsConstructor
public class ServicesController {

    private final ServiceAssurances service;

    // ======== Partenaires & recommandations ========

    @GetMapping("/insurance/partners")
    public ResponseEntity<List<PartnerResponseDTO>> getPartners() {
        return ResponseEntity.ok(service.getInsurancePartners());
    }

    @GetMapping("/insurance/recommendations/{vehicleId}")
    public ResponseEntity<List<RecommendationResponseDTO>> getRecommendations(
            @PathVariable Long vehicleId
    ) {
        return ResponseEntity.ok(service.getInsuranceRecommendations(vehicleId));
    }

    // ======== Assurances ========

    @GetMapping("/insurance/policies")
    public ResponseEntity<List<InsurancePolicyResponseDTO>> getPolicies(
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.getAllPoliciesByUser(user.getId()));
    }

    @PostMapping("/insurance/subscribe")
    public ResponseEntity<InsurancePolicyResponseDTO> subscribeInsurance(
            @Valid @RequestBody SubscribeInsuranceRequestDTO request,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.subscribeInsurance(request, user.getId()));
    }

    // ======== Visites techniques ========

    @GetMapping("/technical/centers")
    public ResponseEntity<List<CenterResponseDTO>> getTechnicalCenters() {
        return ResponseEntity.ok(service.getTechnicalCenters());
    }

    @PostMapping("/technical/book")
    public ResponseEntity<TechnicalVisitResponseDTO> bookTechnicalVisit(
            @Valid @RequestBody BookingRequestDTO request,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.bookTechnicalVisit(request, user.getId()));
    }

    @GetMapping("/technical/visits")
    public ResponseEntity<List<TechnicalVisitResponseDTO>> getTechnicalVisits(
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.getTechnicalVisitsByUser(user.getId()));
    }

    // ======== Notifications combinées (assurance + technique) ========

    @GetMapping("/notifications")
    public ResponseEntity<List<NotificationResponseDTO>> getNotifications(
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(service.getNotifications(user.getId()));
    }
}
