package com.fleet360.api.service.Impl;

import com.fleet360.api.dto.request.*;
import com.fleet360.api.dto.response.AlertResponseDTO;
import com.fleet360.api.dto.response.AlertStatsDTO;
import com.fleet360.api.entity.Alert;
import com.fleet360.api.entity.Driver;
import com.fleet360.api.entity.Vehicle;
import com.fleet360.api.repository.AlertRepository;
import com.fleet360.api.repository.DriverRepository;
import com.fleet360.api.repository.VehicleRepository;
import com.fleet360.api.repository.specs.AlertSpecifications;
import com.fleet360.api.service.AlertService;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Service
@RequiredArgsConstructor
public class AlertServiceImpl implements AlertService {

    private final AlertRepository alertRepository;
    private final VehicleRepository vehicleRepository;
    private final DriverRepository driverRepository;

    @Override
    public AlertResponseDTO createAlert(CreateAlertDTO req) {
        Vehicle vehicle = vehicleRepository.findById(req.getVehicleId())
                .orElseThrow(() -> new EntityNotFoundException("Véhicule introuvable"));
        if (!vehicle.getOrganizationId().equals(req.getOrganizationId()))
            throw new IllegalArgumentException("OrganizationId incohérent");

        Driver driver = null;
        if (req.getDriverId() != null) {
            driver = driverRepository.findById(req.getDriverId())
                    .orElseThrow(() -> new EntityNotFoundException("Chauffeur introuvable"));
        }

        Alert alert = new Alert();
        alert.setOrganizationId(req.getOrganizationId());
        alert.setVehicle(vehicle);
        alert.setDriver(driver);
        alert.setType(req.getType());
        alert.setSeverity(req.getSeverity());
        alert.setTitle(req.getTitle());
        alert.setDescription(req.getDescription());
        alert.setValueDetected(req.getValueDetected());
        alert.setLimitValue(req.getLimitValue());
        alert.setDurationText(req.getDurationText());
        alert.setLocationText(req.getLocationText());

        alert = alertRepository.save(alert);
        return toResponse(alert);
    }

    @Override
    public Page<AlertResponseDTO> getAlerts(String organizationId, AlertFilterDTO filter, Pageable pageable) {
        LocalDateTime from = filter.getFromDate() == null ? null : filter.getFromDate().atStartOfDay();
        LocalDateTime to   = filter.getToDate()   == null ? null : filter.getToDate().atTime(LocalTime.MAX);

        Specification<Alert> spec = Specification.where(AlertSpecifications.organizationIs(organizationId))
                .and(filter.getArchived() != null && !filter.getArchived() ? AlertSpecifications.notArchived() : null)
                .and(AlertSpecifications.vehicleIdIs(filter.getVehicleId()))
                .and(AlertSpecifications.typeIs(filter.getType()))
                .and(AlertSpecifications.severityIs(filter.getSeverity()))
                .and(AlertSpecifications.resolvedIs(filter.getResolved()))
                .and(AlertSpecifications.createdBetween(from, to))
                .and(AlertSpecifications.searchText(filter.getQ()));

        return alertRepository.findAll(spec, pageable).map(this::toResponse);
    }

    @Override
    public AlertResponseDTO getAlertById(Long id, String organizationId) {
        Alert a = alertRepository.findById(id)
                .filter(x -> x.getOrganizationId().equals(organizationId))
                .orElseThrow(() -> new EntityNotFoundException("Alerte introuvable"));
        return toResponse(a);
    }

    @Override
    public AlertResponseDTO updateAlert(Long id, String organizationId, UpdateAlertDTO dto) {
        Alert a = alertRepository.findById(id)
                .filter(x -> x.getOrganizationId().equals(organizationId))
                .orElseThrow(() -> new EntityNotFoundException("Alerte introuvable"));
        if (dto.getTitle() != null) a.setTitle(dto.getTitle());
        if (dto.getDescription() != null) a.setDescription(dto.getDescription());
        if (dto.getValueDetected() != null) a.setValueDetected(dto.getValueDetected());
        if (dto.getLimitValue() != null) a.setLimitValue(dto.getLimitValue());
        if (dto.getDurationText() != null) a.setDurationText(dto.getDurationText());
        if (dto.getLocationText() != null) a.setLocationText(dto.getLocationText());
        if (dto.getArchived() != null) a.setArchived(dto.getArchived());

        a = alertRepository.save(a);
        return toResponse(a);
    }

    @Override
    public AlertResponseDTO resolveAlert(Long id, String organizationId, ResolveAlertDTO dto) {
        Alert a = alertRepository.findById(id)
                .filter(x -> x.getOrganizationId().equals(organizationId))
                .orElseThrow(() -> new EntityNotFoundException("Alerte introuvable"));

        boolean newResolved = dto.isResolved();
        if (newResolved != a.isResolved()) {
            a.setResolved(newResolved);
            a.setResolvedAt(newResolved ? LocalDateTime.now() : null);
        }
        if (dto.getResolvedBy() != null) a.setResolvedBy(dto.getResolvedBy());
        if (dto.getArchived() != null && dto.getArchived()) a.setArchived(true);

        a = alertRepository.save(a);
        return toResponse(a);
    }

    @Override
    public AlertResponseDTO acknowledgeAlert(Long id, String organizationId, AcknowledgeAlertDTO dto) {
        Alert a = alertRepository.findById(id)
                .filter(x -> x.getOrganizationId().equals(organizationId))
                .orElseThrow(() -> new EntityNotFoundException("Alerte introuvable"));
        // ici, tu peux marquer un champ "acknowledged" si tu en ajoutes un
        return toResponse(a);
    }

    @Override
    public void deleteAlert(Long id, String organizationId) {
        Alert a = alertRepository.findById(id)
                .filter(x -> x.getOrganizationId().equals(organizationId))
                .orElseThrow(() -> new EntityNotFoundException("Alerte introuvable"));
        alertRepository.delete(a);
    }

    @Override
    public AlertStatsDTO getAlertStats(String organizationId, LocalDate fromDate, LocalDate toDate) {
        // calcule tes stats via Specifications + count, ou via requêtes custom
        return new AlertStatsDTO();
    }

    @Override
    public String exportAlertsCsv(String organizationId, AlertFilterDTO filter) {
        // réutilise getAlerts(...) en PageRequest.of(0, 10000) puis concatène
        return "";
    }

    private AlertResponseDTO toResponse(Alert a) {
        AlertResponseDTO r = new AlertResponseDTO();
        r.setId(a.getId());
        r.setOrganizationId(a.getOrganizationId());
        if (a.getVehicle() != null) {
            r.setVehicleId(a.getVehicle().getId());
            r.setVehicleRegistrationNumber(a.getVehicle().getRegistrationNumber());
            String brand = a.getVehicle().getBrand() == null ? "" : a.getVehicle().getBrand();
            String model = a.getVehicle().getModel() == null ? "" : a.getVehicle().getModel();
            r.setVehicleName((brand + " " + model).trim());
        }
        if (a.getDriver() != null) {
            r.setDriverId(a.getDriver().getId());
            r.setDriverName(a.getDriver().getFirstName() + " " + a.getDriver().getLastName());
        }
        r.setType(a.getType());
        r.setSeverity(a.getSeverity());
        r.setTitle(a.getTitle());
        r.setDescription(a.getDescription());
        r.setValueDetected(a.getValueDetected());
        r.setLimitValue(a.getLimitValue());
        r.setDurationText(a.getDurationText());
        r.setLocationText(a.getLocationText());
        r.setResolved(a.isResolved());
        r.setResolvedAt(a.getResolvedAt());
        r.setResolvedBy(a.getResolvedBy());
        r.setArchived(a.isArchived());
        r.setCreatedAt(a.getCreatedAt());
        return r;
    }
}
