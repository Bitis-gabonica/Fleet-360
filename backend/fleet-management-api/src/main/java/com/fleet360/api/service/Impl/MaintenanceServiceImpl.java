// src/main/java/com/fleet360/api/service/Impl/MaintenanceServiceImpl.java
package com.fleet360.api.service.Impl;

import com.fleet360.api.dto.request.CreateMaintenanceRequestDTO;
import com.fleet360.api.dto.request.UpdateMaintenanceStatusRequestDTO;
import com.fleet360.api.dto.response.MaintenanceResponseDTO;
import com.fleet360.api.dto.response.MaintenanceStatsResponseDTO;
import com.fleet360.api.dto.response.TechnicianResponseDTO;
import com.fleet360.api.entity.MaintenanceTask;
import com.fleet360.api.entity.Technician;
import com.fleet360.api.entity.Vehicle;
import com.fleet360.api.repository.MaintenanceTaskRepository;
import com.fleet360.api.repository.TechnicianRepository;
import com.fleet360.api.repository.VehicleRepository;
import com.fleet360.api.service.MaintenanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class MaintenanceServiceImpl implements MaintenanceService {

    private final MaintenanceTaskRepository maintenanceRepo;
    private final VehicleRepository vehicleRepo;
    private final TechnicianRepository technicianRepo;

    @Override
    @Transactional
    public MaintenanceResponseDTO create(CreateMaintenanceRequestDTO req, Long userId) {
        Vehicle v = vehicleRepo.findVehicleByRegistrationNumber(req.getVehiculePlaque())
                .orElseThrow(() -> new RuntimeException("Véhicule introuvable"));

        if (v.getUser() == null || !v.getUser().getId().equals(userId))
            throw new RuntimeException("Accès non autorisé à ce véhicule");

        MaintenanceTask t = new MaintenanceTask();
        t.setVehicle(v);
        t.setType(parseType(req.getType()));
        t.setPriority(parsePriority(req.getPriorite()));
        t.setStatus(MaintenanceTask.Status.PLANIFIEE);
        t.setIntervention(req.getIntervention());
        t.setPlannedDate(LocalDate.parse(req.getDatePrevue()));
        t.setEstimatedDurationMinutes(mapDuration(req.getDureeEstimee()));
        t.setEstimatedCostXof(req.getCoutEstime());
        t.setMileageKm(req.getKilometrage());
        t.setComments(req.getCommentaires());

        if (req.getTechnicienId() != null) {
            Technician tech = technicianRepo.findById(req.getTechnicienId())
                    .orElseThrow(() -> new RuntimeException("Technicien introuvable"));
            t.setTechnicianId(tech.getId());
            t.setTechnicianName(tech.getFirstName() + " " + tech.getLastName());
            t.setTechnicianSpeciality(tech.getSpeciality());
        } else {
            t.setTechnicianName(req.getTechnicienNom());
            t.setTechnicianSpeciality(req.getTechnicienSpecialite());
        }

        return MaintenanceResponseDTO.of(maintenanceRepo.save(t));
    }

    @Override
    @Transactional(readOnly = true)
    public List<MaintenanceResponseDTO> listPlanning(Long userId, String q, String status, String priority) {
        List<MaintenanceTask> all = maintenanceRepo.findByVehicleUserId(userId);

        return all.stream()
                .filter(t -> status == null || status.equalsIgnoreCase("tous")
                        || t.getStatus().name().equalsIgnoreCase(status))
                .filter(t -> priority == null || priority.equalsIgnoreCase("tous")
                        || t.getPriority().name().equalsIgnoreCase(priority))
                .filter(t -> q == null || q.isBlank() || matchesSearch(t, q))
                .sorted(Comparator.comparing(MaintenanceTask::getPlannedDate))
                .map(MaintenanceResponseDTO::of)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MaintenanceResponseDTO> listHistory(Long userId) {
        return maintenanceRepo.findByVehicleUserId(userId).stream()
                .filter(t -> t.getStatus() == MaintenanceTask.Status.TERMINEE)
                .sorted(Comparator.comparing(MaintenanceTask::getPlannedDate).reversed())
                .map(MaintenanceResponseDTO::of)
                .toList();
    }

    @Override
    @Transactional
    public MaintenanceResponseDTO start(Long maintenanceId, Long userId) {
        MaintenanceTask t = maintenanceRepo.findById(maintenanceId)
                .orElseThrow(() -> new RuntimeException("Maintenance introuvable"));
        if (!t.getVehicle().getUser().getId().equals(userId))
            throw new RuntimeException("Accès refusé");
        t.setStatus(MaintenanceTask.Status.EN_COURS);
        return MaintenanceResponseDTO.of(maintenanceRepo.save(t));
    }

    @Override
    @Transactional
    public MaintenanceResponseDTO complete(Long maintenanceId, UpdateMaintenanceStatusRequestDTO req, Long userId) {
        MaintenanceTask t = maintenanceRepo.findById(maintenanceId)
                .orElseThrow(() -> new RuntimeException("Maintenance introuvable"));
        if (!t.getVehicle().getUser().getId().equals(userId))
            throw new RuntimeException("Accès refusé");

        if (req.getStatus() != null)
            t.setStatus(parseStatus(req.getStatus()));
        if (req.getCostXof() != null)
            t.setCostXof(req.getCostXof());
        if (req.getComments() != null)
            t.setComments(req.getComments());

        return MaintenanceResponseDTO.of(maintenanceRepo.save(t));
    }

    @Override
    @Transactional(readOnly = true)
    public MaintenanceStatsResponseDTO getStats(Long userId) {
        var tasks = maintenanceRepo.findByVehicleUserId(userId);

        int totalVehicles = (int) tasks.stream().map(t -> t.getVehicle().getId()).distinct().count();
        int enMaintenance = (int) tasks.stream().filter(t -> t.getStatus() == MaintenanceTask.Status.EN_COURS).count();
        int planifiees = (int) tasks.stream().filter(t -> t.getStatus() == MaintenanceTask.Status.PLANIFIEE).count();
        int retard = (int) tasks.stream().filter(t -> t.getStatus() == MaintenanceTask.Status.RETARD).count();
        long coutMensuel = tasks.stream()
                .filter(t -> t.getPlannedDate() != null && t.getPlannedDate().getMonthValue() == LocalDate.now().getMonthValue())
                .mapToLong(t -> (t.getCostXof() != null ? t.getCostXof() : (t.getEstimatedCostXof() == null ? 0L : t.getEstimatedCostXof())))
                .sum();

        int dispo = (int) technicianRepo.findAll().stream().filter(t -> t.getStatus() == Technician.Status.DISPONIBLE).count();
        int totalTech = (int) technicianRepo.count();

        MaintenanceStatsResponseDTO dto = new MaintenanceStatsResponseDTO();
        dto.setTotalVehicles(totalVehicles);
        dto.setEnMaintenance(enMaintenance);
        dto.setMaintenancesPrevues(planifiees);
        dto.setMaintenancesRetard(retard);
        dto.setCoutMensuel(coutMensuel);
        dto.getTechniciens().setDisponibles(dispo);
        dto.getTechniciens().setTotal(totalTech);
        return dto;
    }

    @Override
    @Transactional(readOnly = true)
    public List<TechnicianResponseDTO> listTechnicians() {
        return technicianRepo.findAll().stream()
                .map(TechnicianResponseDTO::of)
                .toList();
    }

    /* ---- helpers ---- */

    private boolean matchesSearch(MaintenanceTask t, String q) {
        String qq = q.toLowerCase(Locale.ROOT);
        return (t.getVehicle().getRegistrationNumber() != null && t.getVehicle().getRegistrationNumber().toLowerCase().contains(qq))
                || (t.getIntervention() != null && t.getIntervention().toLowerCase().contains(qq))
                || (t.getTechnicianName() != null && t.getTechnicianName().toLowerCase().contains(qq));
    }

    private MaintenanceTask.Type parseType(String type) {
        return ("curative".equalsIgnoreCase(type)) ? MaintenanceTask.Type.CURATIVE : MaintenanceTask.Type.PREVENTIVE;
    }

    private MaintenanceTask.Priority parsePriority(String p) {
        return ("urgente".equalsIgnoreCase(p)) ? MaintenanceTask.Priority.URGENTE : MaintenanceTask.Priority.NORMALE;
    }

    private MaintenanceTask.Status parseStatus(String s) {
        return switch (s.toLowerCase()) {
            case "en_cours" -> MaintenanceTask.Status.EN_COURS;
            case "terminee" -> MaintenanceTask.Status.TERMINEE;
            case "retard" -> MaintenanceTask.Status.RETARD;
            default -> MaintenanceTask.Status.PLANIFIEE;
        };
    }

    private Integer mapDuration(String label) {
        if (label == null) return null;
        return switch (label) {
            case "1h" -> 60;
            case "2h" -> 120;
            case "3h" -> 180;
            case "4h" -> 240;
            case "1j" -> 480;
            case "2j" -> 960;
            case "3j" -> 1440;
            default -> null;
        };
    }
}
