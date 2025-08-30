package com.fleet360.api.service;

import com.fleet360.api.dto.request.CreateMaintenanceRequestDTO;
import com.fleet360.api.dto.request.UpdateMaintenanceStatusRequestDTO;
import com.fleet360.api.dto.response.MaintenanceResponseDTO;
import com.fleet360.api.dto.response.MaintenanceStatsResponseDTO;
import com.fleet360.api.dto.response.TechnicianResponseDTO;

import java.util.List;

public interface MaintenanceService {

    MaintenanceResponseDTO create(CreateMaintenanceRequestDTO req, Long userId);

    List<MaintenanceResponseDTO> listPlanning(Long userId, String q, String status, String priority);

    List<MaintenanceResponseDTO> listHistory(Long userId);

    MaintenanceResponseDTO start(Long maintenanceId, Long userId);

    MaintenanceResponseDTO complete(Long maintenanceId, UpdateMaintenanceStatusRequestDTO req, Long userId);

    MaintenanceStatsResponseDTO getStats(Long userId);

    List<TechnicianResponseDTO> listTechnicians(); // dispo + tous si besoin
}