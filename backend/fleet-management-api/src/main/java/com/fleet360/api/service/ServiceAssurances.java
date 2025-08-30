package com.fleet360.api.service;


import com.fleet360.api.dto.request.BookingRequestDTO;
import com.fleet360.api.dto.request.SubscribeInsuranceRequestDTO;
import com.fleet360.api.dto.response.*;

import java.util.List;

public interface ServiceAssurances {

    // ===== PARTENAIRES & RECOMMANDATIONS =====
    List<PartnerResponseDTO> getInsurancePartners();
    List<RecommendationResponseDTO> getInsuranceRecommendations(Long vehicleId);

    // ===== ASSURANCES =====
    List<InsurancePolicyResponseDTO> getAllPoliciesByUser(Long userId);
    InsurancePolicyResponseDTO subscribeInsurance(SubscribeInsuranceRequestDTO request, Long userId);

    // ===== VISITES TECHNIQUES =====
    List<CenterResponseDTO> getTechnicalCenters();
    TechnicalVisitResponseDTO bookTechnicalVisit(BookingRequestDTO request, Long userId);
    List<TechnicalVisitResponseDTO> getTechnicalVisitsByUser(Long userId);

    // ===== NOTIFICATIONS =====
    List<NotificationResponseDTO> getNotifications(Long userId);
}