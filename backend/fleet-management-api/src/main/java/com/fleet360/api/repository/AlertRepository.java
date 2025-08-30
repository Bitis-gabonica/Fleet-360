package com.fleet360.api.repository;

import com.fleet360.api.entity.Alert;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;




public interface AlertRepository
        extends JpaRepository<Alert, Long>, JpaSpecificationExecutor<Alert> {
    List<Alert> findByOrganizationId(String organizationId);
    List<Alert> findByVehicle_Id(Long vehicleId);
    List<Alert> findByDriver_Id(Long driverId);
}