package com.fleet360.api.repository;

import com.fleet360.api.entity.Vehicle;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface VehicleRepository extends JpaRepository<Vehicle, Long> {

//    // Trouver par organisation
//    List<Vehicle> findByOrganizationId(String organizationId);
//
//    // Trouver par organisation et statut
//    List<Vehicle> findByOrganizationIdAndStatus(String organizationId, Vehicle.VehicleStatus status);
//
//    // Trouver par organisation et type de tenant
//    List<Vehicle> findByOrganizationIdAndTenantType(String organizationId, Vehicle.TenantType tenantType);
//
//    // Trouver par organisation et tenant ID
//    List<Vehicle> findByOrganizationIdAndTenantId(String organizationId, String tenantId);
//
//    // Trouver par numéro d'immatriculation et organisation
//    Optional<Vehicle> findByRegistrationNumberAndOrganizationId(String registrationNumber, String organizationId);
//
//    // Trouver par VIN et organisation
//    Optional<Vehicle> findByVinAndOrganizationId(String vin, String organizationId);
//
//    // Trouver les véhicules actifs par organisation
//    List<Vehicle> findByOrganizationIdAndStatusOrderByCreatedAtDesc(String organizationId, Vehicle.VehicleStatus status);
//
//    // Trouver les véhicules nécessitant une maintenance
//    @Query("SELECT v FROM Vehicle v WHERE v.organizationId = :organizationId AND v.nextMaintenanceDate <= CURRENT_DATE")
//    List<Vehicle> findVehiclesNeedingMaintenance(@Param("organizationId") String organizationId);
//
//    // Trouver les véhicules avec carburant faible
//    @Query("SELECT v FROM Vehicle v WHERE v.organizationId = :organizationId AND v.currentFuelLevel <= :threshold")
//    List<Vehicle> findVehiclesWithLowFuel(@Param("organizationId") String organizationId, @Param("threshold") Double threshold);
//
//    // Compter les véhicules par organisation
//    long countByOrganizationId(String organizationId);
//
//    // Compter les véhicules par organisation et statut
//    long countByOrganizationIdAndStatus(String organizationId, Vehicle.VehicleStatus status);
//
//    // Vérifier si un numéro d'immatriculation existe dans une organisation
//    boolean existsByRegistrationNumberAndOrganizationId(String registrationNumber, String organizationId);
//
//    // Vérifier si un VIN existe dans une organisation
//    boolean existsByVinAndOrganizationId(String vin, String organizationId);
//
//    // Trouver les véhicules par utilisateur (pour Client C)
//    List<Vehicle> findByUserIdAndOrganizationId(Long userId, String organizationId);


    Page<Vehicle> getAllByUserId(Long userId, Pageable pageable);

    Page<Vehicle> getAllByUserIdAndStatus(Long userId, Vehicle.VehicleStatus status, Pageable pageable);

    Optional<Vehicle> findVehicleByIdAndUserId(Long vehicleId, Long userId);

    void deleteVehicleByIdAndUserId(Long vehicleId, Long userId);
    Optional<Vehicle> findVehicleByUserIdAndRegistrationNumber(Long userId, String registrationNumber);

    List<Vehicle> findAllByUserId(Long userId);

    Optional<Vehicle> findVehicleByRegistrationNumber(String registrationNumber);


    // Trouver les véhicules récents par organisation
//    @Query("SELECT v FROM Vehicle v WHERE v.organizationId = :organizationId ORDER BY v.createdAt DESC")
//    List<Vehicle> findRecentVehiclesByOrganization(@Param("organizationId") String organizationId);
} 