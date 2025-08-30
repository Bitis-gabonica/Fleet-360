package com.fleet360.api.service;

import com.fleet360.api.dto.request.*;
import com.fleet360.api.dto.response.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;

public interface AlertService {

    AlertResponseDTO createAlert(CreateAlertDTO createAlertDTO);

    Page<AlertResponseDTO> getAlerts(String organizationId,
                                     AlertFilterDTO filter,
                                     Pageable pageable);

    AlertResponseDTO getAlertById(Long id, String organizationId);

    AlertResponseDTO updateAlert(Long id,
                                 String organizationId,
                                 UpdateAlertDTO updateAlertDTO);

    AlertResponseDTO resolveAlert(Long id,
                                  String organizationId,
                                  ResolveAlertDTO resolveAlertDTO);

    AlertResponseDTO acknowledgeAlert(Long id,
                                      String organizationId,
                                      AcknowledgeAlertDTO acknowledgeAlertDTO);

    void deleteAlert(Long id, String organizationId);

    AlertStatsDTO getAlertStats(String organizationId, LocalDate fromDate, LocalDate toDate);

    String exportAlertsCsv(String organizationId, AlertFilterDTO filter);
}

