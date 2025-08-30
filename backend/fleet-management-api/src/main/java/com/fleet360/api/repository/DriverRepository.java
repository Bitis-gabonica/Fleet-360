package com.fleet360.api.repository;

import com.fleet360.api.entity.Driver;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface DriverRepository extends JpaRepository<Driver, Long> {

//    // Trouver par email
//    Optional<Driver> findByEmail(String email);
//
//    // Trouver par véhicule
//    List<Driver> findByVehicleId(Long vehicleId);
//
//    // Trouver par statut
//    List<Driver> findByStatus(Driver.DriverStatus status);
//
//    // Trouver les chauffeurs disponibles
//    List<Driver> findByIsAvailableTrue();
//
//    // Trouver par véhicule et statut
//    List<Driver> findByVehicleIdAndStatus(Long vehicleId, Driver.DriverStatus status);
//
//    // Trouver par nom et prénom
//    List<Driver> findByFirstNameAndLastName(String firstName, String lastName);
//
//    // Trouver par numéro de permis
//    Optional<Driver> findByLicenseNumber(String licenseNumber);
//
//    // Trouver les chauffeurs avec permis expiré
//    @Query("SELECT d FROM Driver d WHERE d.licenseExpiryDate <= :expiryDate")
//    List<Driver> findDriversWithExpiredLicense(@Param("expiryDate") LocalDate expiryDate);
//
//    // Trouver les chauffeurs avec permis expirant bientôt
//    @Query("SELECT d FROM Driver d WHERE d.licenseExpiryDate BETWEEN :startDate AND :endDate")
//    List<Driver> findDriversWithLicenseExpiringSoon(@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);
//
//    // Vérifier si un email existe
//    boolean existsByEmail(String email);
//
//    // Vérifier si un numéro de permis existe
//    boolean existsByLicenseNumber(String licenseNumber);
//
//    // Compter les chauffeurs par véhicule
//    long countByVehicleId(Long vehicleId);
//
//    // Compter les chauffeurs disponibles par véhicule
//    long countByVehicleIdAndIsAvailableTrue(Long vehicleId);
//
//    // Trouver les chauffeurs par organisation (via véhicule)
//    @Query("SELECT d FROM Driver d JOIN Vehicle v ON d.vehicle.id = v.id WHERE v.organizationId = :organizationId")
//    List<Driver> findDriversByOrganization(@Param("organizationId") String organizationId);
//
//    // Trouver les chauffeurs actifs par organisation
//    @Query("SELECT d FROM Driver d JOIN Vehicle v ON d.vehicle.id = v.id WHERE v.organizationId = :organizationId AND d.status = 'ACTIVE'")
//    List<Driver> findActiveDriversByOrganization(@Param("organizationId") String organizationId);
//
//    // Trouver les chauffeurs disponibles par organisation
//    @Query("SELECT d FROM Driver d JOIN Vehicle v ON d.vehicle.id = v.id WHERE v.organizationId = :organizationId AND d.isAvailable = true")
//    List<Driver> findAvailableDriversByOrganization(@Param("organizationId") String organizationId);
//
//    // Trouver les chauffeurs récents par organisation
//    @Query("SELECT d FROM Driver d JOIN Vehicle v ON d.vehicle.id = v.id WHERE v.organizationId = :organizationId ORDER BY d.createdAt DESC")
//    List<Driver> findRecentDriversByOrganization(@Param("organizationId") String organizationId);

    Page<Driver> getAllDriversByUserId(Long userId, Pageable pageable);
    Page<Driver> getAllByUserIdAndStatus(Long userId, Driver.DriverStatus status, Pageable pageable);
    Optional<Driver> findDriverByIdAndUserId(Long id, Long userId);
    void deleteDriverByIdAndUserId(Long id, Long userId);



} 