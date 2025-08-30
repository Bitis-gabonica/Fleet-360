package com.fleet360.api.service.Impl;

import com.fleet360.api.dto.request.BookingRequestDTO;
import com.fleet360.api.dto.request.SubscribeInsuranceRequestDTO;
import com.fleet360.api.dto.response.*;
import com.fleet360.api.entity.*;
import com.fleet360.api.repository.*;
import com.fleet360.api.service.ServiceAssurances;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ServiceAssurancesImpl implements ServiceAssurances {

    private final InsurancePartnerRepository insurancePartnerRepository;
    private final InsurancePolicyRepository insurancePolicyRepository;
    private final TechnicalCenterRepository technicalCenterRepository;
    private final TechnicalVisitRepository technicalVisitRepository;
    private final VehicleRepository vehicleRepository;
    private final UserRepository userRepository;
    // null-safe helpers
    private static double toDouble(java.math.BigDecimal v) { return v == null ? 0.0 : v.doubleValue(); }
    private static double nz(Double v) { return v == null ? 0.0 : v; }
    private static long nz(Long v)     { return v == null ? 0L    : v; }


    // ================== PARTENAIRES & RECOMMANDATIONS ==================

    @Override
    @Transactional(readOnly = true)
    public List<PartnerResponseDTO> getInsurancePartners() {
        return insurancePartnerRepository.findAll()
                .stream()
                .map(PartnerResponseDTO::of)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<RecommendationResponseDTO> getInsuranceRecommendations(Long vehicleId) {
        // On récupère un score "basique" depuis une éventuelle dernière police, sinon défaut 75
        int drivingScore = insurancePolicyRepository
                .findTopByVehicleIdOrderByStartDateDesc(vehicleId)
                .map(InsurancePolicy::getDrivingScore)
                .filter(Objects::nonNull)
                .orElse(75);

        return insurancePartnerRepository.findAll().stream()
                .map(p -> {
                    double potential = toDouble(p.getDiscountPotential()); // <— conversion BigDecimal
                    double discountRate =
                            drivingScore >= 90 ? potential :
                                    drivingScore >= 80 ? potential * 0.7 :
                                            drivingScore >= 70 ? potential * 0.4 : 0.0;

                    long base = nz(p.getBasePrice());            // null-safe
                    long adjusted = Math.round(base * (1 - discountRate));
                    long savings = base - adjusted;

                    RecommendationResponseDTO dto = new RecommendationResponseDTO();
                    dto.setPartnerCode(p.getCode());
                    dto.setPartnerName(p.getName());
                    dto.setLogo(p.getLogo());
                    dto.setRating(nz(p.getRating()));            // null-safe
                    dto.setAdjustedPrice(adjusted);
                    dto.setDiscountRate(discountRate);
                    dto.setDrivingScore(drivingScore);
                    dto.setSavings(savings);
                    dto.setRecommendationScore((dto.getRating() * 20.0) + (discountRate * 100.0) + (drivingScore * 0.5));
                    return dto;
                })
                .sorted(Comparator.comparingDouble(RecommendationResponseDTO::getRecommendationScore).reversed())
                .toList();

    }

    // ================== ASSURANCES ==================

    @Override
    @Transactional(readOnly = true)
    public List<InsurancePolicyResponseDTO> getAllPoliciesByUser(Long userId) {
        // Hypothèse: repo fournit les policies par userId via la relation vehicle.user.id
        return insurancePolicyRepository.findByVehicleUserId(userId)
                .stream()
                .map(InsurancePolicyResponseDTO::of)
                .toList();
    }

    @Override
    @Transactional
    public InsurancePolicyResponseDTO subscribeInsurance(SubscribeInsuranceRequestDTO request, Long userId) {
        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() -> new RuntimeException("Véhicule non trouvé"));
        if (vehicle.getUser() == null || !vehicle.getUser().getId().equals(userId)) {
            throw new RuntimeException("Accès non autorisé à ce véhicule");
        }

        InsurancePartner partner = insurancePartnerRepository.findByCode(request.getPartnerCode())
                .orElseThrow(() -> new RuntimeException("Assureur introuvable"));

        // Prime = base partner (simple)
        long premium = partner.getBasePrice() == null ? 0L : partner.getBasePrice();

        InsurancePolicy policy = new InsurancePolicy();
        policy.setVehicle(vehicle);
        policy.setPartner(partner);
        policy.setPolicyNumber(buildPolicyNumber(vehicle));
        policy.setStartDate(LocalDate.now());
        policy.setExpirationDate(LocalDate.now().plusYears(1));
        policy.setPremium(premium);
        policy.setCoverageType("TOUS_RISQUES");
        policy.setDrivingScore(estimateDrivingScoreFor(vehicle)); // simple estimation
        policy.setClaimsHistory(0);
        policy.setStatus(InsurancePolicy.Status.ACTIVE);

        InsurancePolicy saved = insurancePolicyRepository.save(policy);
        return InsurancePolicyResponseDTO.of(saved);
    }

    // ================== VISITES TECHNIQUES ==================

    @Override
    @Transactional(readOnly = true)
    public List<CenterResponseDTO> getTechnicalCenters() {
        return technicalCenterRepository.findAll()
                .stream()
                .map(CenterResponseDTO::of)
                .toList();
    }

    @Override
    @Transactional
    public TechnicalVisitResponseDTO bookTechnicalVisit(BookingRequestDTO request, Long userId) {
        Vehicle vehicle = vehicleRepository.findById(request.getVehicleId())
                .orElseThrow(() -> new RuntimeException("Véhicule non trouvé"));
        if (vehicle.getUser() == null || !vehicle.getUser().getId().equals(userId)) {
            throw new RuntimeException("Accès non autorisé à ce véhicule");
        }

        TechnicalCenter center = technicalCenterRepository.findById(request.getCenterId())
                .orElseThrow(() -> new RuntimeException("Centre technique introuvable"));

        TechnicalVisit visit = technicalVisitRepository.findTopByVehicleIdOrderByLastVisitDesc(vehicle.getId())
                .orElse(new TechnicalVisit());

        visit.setVehicle(vehicle);
        visit.setCenter(center);
        visit.setScheduledDate(request.getDate());
        visit.setStatus(TechnicalVisit.Status.SCHEDULED);

        if (visit.getCertificateNumber() == null) {
            visit.setCertificateNumber(generateCertificateNumber(vehicle));
        }
        if (visit.getNextDue() == null) {
            visit.setNextDue(LocalDate.now().plusYears(1));
        }
        visit.setValid(Boolean.TRUE);

        TechnicalVisit saved = technicalVisitRepository.save(visit);
        return TechnicalVisitResponseDTO.of(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TechnicalVisitResponseDTO> getTechnicalVisitsByUser(Long userId) {
        return technicalVisitRepository.findByVehicleUserId(userId)
                .stream()
                .map(TechnicalVisitResponseDTO::of)
                .toList();
    }

    // ================== NOTIFICATIONS ==================

    @Override
    @Transactional(readOnly = true)
    public List<NotificationResponseDTO> getNotifications(Long userId) {
        // Policies proches d’expiration (<= 30 jours)
        List<NotificationResponseDTO> fromPolicies = insurancePolicyRepository.findByVehicleUserId(userId)
                .stream()
                .map(p -> {
                    long days = ChronoUnit.DAYS.between(LocalDate.now(), p.getExpirationDate());
                    if (days <= 30) {
                        NotificationResponseDTO n = new NotificationResponseDTO();
                        n.setId("ins-" + p.getId());
                        n.setType("insurance");
                        n.setPriority(days <= 7 ? "high" : "medium");
                        n.setVehicleId(p.getVehicle().getRegistrationNumber());
                        n.setTitle("Assurance expirant bientôt");
                        n.setMessage("La police " + p.getPolicyNumber() + " expire le " + p.getExpirationDate());
                        n.setDaysLeft((int) days);
                        n.setAction("renew");
                        return n;
                    }
                    return null;
                })
                .filter(Objects::nonNull)
                .toList();

        // Visites techniques dues (<= 30 jours)
        List<NotificationResponseDTO> fromVisits = technicalVisitRepository.findByVehicleUserId(userId)
                .stream()
                .map(v -> {
                    if (v.getNextDue() == null) return null;
                    long days = ChronoUnit.DAYS.between(LocalDate.now(), v.getNextDue());
                    if (days <= 30) {
                        NotificationResponseDTO n = new NotificationResponseDTO();
                        n.setId("tech-" + v.getId());
                        n.setType("technical");
                        n.setPriority(days <= 7 ? "high" : "medium");
                        n.setVehicleId(v.getVehicle().getRegistrationNumber());
                        n.setTitle("Visite technique à programmer");
                        n.setMessage("La visite technique est due pour " + v.getVehicle().getRegistrationNumber());
                        n.setDaysLeft((int) days);
                        n.setAction("book");
                        return n;
                    }
                    return null;
                })
                .filter(Objects::nonNull)
                .toList();

        return List.copyOf(
                new java.util.ArrayList<NotificationResponseDTO>() {{
                    addAll(fromPolicies);
                    addAll(fromVisits);
                }}
        );
    }

    // ================== Helpers internes ==================

    private String buildPolicyNumber(Vehicle v) {
        String rn = v.getRegistrationNumber() == null ? "UNKNOWN" : v.getRegistrationNumber().replaceAll("\\W", "");
        return "POL-" + rn + "-" + LocalDate.now().getYear();
    }

    private int estimateDrivingScoreFor(Vehicle v) {
        return 80;
    }

    private String generateCertificateNumber(Vehicle v) {
        String rn = v.getRegistrationNumber() == null ? "VHC" : v.getRegistrationNumber().replaceAll("\\W", "");
        return "VT-" + rn + "-" + LocalDate.now().getYear();
    }
}