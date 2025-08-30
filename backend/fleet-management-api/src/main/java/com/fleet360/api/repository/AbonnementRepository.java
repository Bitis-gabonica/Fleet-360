package com.fleet360.api.repository;

import com.fleet360.api.entity.Abonnement;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface AbonnementRepository extends JpaRepository<Abonnement, Long> {


//    List<Abonnement> findByVehicleIdAndOrganizationId(Long vehicleId, String organizationId);
//
//    Page<Abonnement> getAllByUserId(Long userId, Pageable pageable);
//
//    List<Abonnement> findByOrganizationId(String organizationId);
//
//    @Query("SELECT a FROM Abonnement a WHERE a.vehicle.id = :vehicleId AND a.status = 'ACTIVE' AND a.endAt > :now")
//    Optional<Abonnement> findActiveAbonnementByVehicleId(@Param("vehicleId") Long vehicleId, @Param("now") LocalDateTime now);
//
//    @Query("SELECT a FROM Abonnement a WHERE a.organizationId = :orgId AND a.status = 'ACTIVE'")
//    List<Abonnement> findActiveAbonnementsByOrganization(@Param("orgId") String organizationId);
}
