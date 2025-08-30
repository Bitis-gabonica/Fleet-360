package com.fleet360.api.service.Impl;

import com.fleet360.api.dto.request.AbonnementItemRequest;
import com.fleet360.api.dto.request.CreateAbonnementRequest;
import com.fleet360.api.dto.response.AbonnementResponse;
import com.fleet360.api.entity.Abonnement;
import com.fleet360.api.entity.AbonnementItem;
import com.fleet360.api.entity.ModuleAbonnement;
import com.fleet360.api.entity.User;
import com.fleet360.api.entity.Vehicle;
import com.fleet360.api.repository.AbonnementRepository;
import com.fleet360.api.repository.ModuleAbonnementRepository;
import com.fleet360.api.repository.UserRepository;
import com.fleet360.api.repository.VehicleRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.crossstore.ChangeSetPersister;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AbonnementServiceImpl implements com.fleet360.api.service.AbonnementService {

    private final UserRepository userRepository;
    private final VehicleRepository vehicleRepository;
    private final AbonnementRepository abonnementRepository;
    private final ModuleAbonnementRepository moduleAbonnementRepository;

    @Override
    @Transactional
    public AbonnementResponse createAbonnement(CreateAbonnementRequest request, Long vehicleId, Long userId) {

        User user = userRepository.findById(userId).orElse(null);
        Vehicle vehicle = vehicleRepository.findById(vehicleId).orElse(null);

        Abonnement ab = new Abonnement();
        ab.setVehicle(vehicle);
        ab.setOrganizationId(
                vehicle != null && vehicle.getOrganizationId() != null
                        ? vehicle.getOrganizationId()
                        : (user != null ? user.getOrganizationId() : null)
        );
        ab.setStartAt(request.getStartAt());
        ab.setEndAt(request.getEndAt());
        ab.setReduction(request.getReduction() == null ? 0f : request.getReduction());
        ab.setStatus(Abonnement.Status.PENDING);

        long totalMensuel = request.getModules().stream()
                .map(mreq -> createItem(ab, mreq))   // crée l’item
                .mapToLong(AbonnementItem::getMonthlyLineTotal)
                .sum();

        totalMensuel = applyGlobalReduction(totalMensuel, ab.getReduction());
        ab.setPrixMensuel(totalMensuel);

        Abonnement saved = abonnementRepository.save(ab);

        if (vehicle != null) {
            vehicle.setLastAbbonementDate(LocalDateTime.now());
            vehicleRepository.save(vehicle);
        }

        return new AbonnementResponse(saved);
    }

    private AbonnementItem createItem(Abonnement ab, AbonnementItemRequest mreq) {
        ModuleAbonnement moduleAbonnement = moduleAbonnementRepository.findById(mreq.getModuleId()).orElseThrow();

        AbonnementItem item = new AbonnementItem();
        item.setModule(moduleAbonnement);
        item.setQuantity(mreq.getQuantity() == null ? 1 : mreq.getQuantity());
        item.setUnitPriceMonthlyXof(moduleAbonnement != null ? moduleAbonnement.getBasePriceMonthlyXof() : 0L);
        item.setItemDiscountPercent(mreq.getItemDiscountPercent() == null ? 0 : mreq.getItemDiscountPercent());

        ab.addAbonnementItem(item);
        return item;
    }

    private long applyGlobalReduction(long total, Float reductionPercent) {
        float r = (reductionPercent == null ? 0f : reductionPercent);
        return (r > 0f) ? Math.round(total * (1.0 - (r / 100.0))) : total;
    }



    @Override
    public List<AbonnementResponse> findAllAbonnements(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        List<Vehicle> vehicles = vehicleRepository.findAllByUserId(user.getId());

        List<Abonnement> abonnements = vehicles.stream()
                .flatMap(v -> v.getAbonnements().stream())
                .toList();

        return abonnements.stream()
                .map(AbonnementResponse::new)
                .toList();
    }


}
