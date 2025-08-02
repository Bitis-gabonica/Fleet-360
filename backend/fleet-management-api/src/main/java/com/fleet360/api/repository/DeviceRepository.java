package com.fleet360.api.repository;

import com.fleet360.api.entity.Device;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeviceRepository extends JpaRepository<Device, Long> {

    // Trouver par IMEI
    Optional<Device> findByImei(String imei);

    // Trouver par véhicule
    List<Device> findByVehicleId(Long vehicleId);

    // Trouver par type d'appareil
    List<Device> findByType(Device.DeviceType type);

    // Trouver par statut
    List<Device> findByStatus(Device.DeviceStatus status);

    // Trouver les appareils en ligne
    List<Device> findByIsOnlineTrue();

    // Trouver les appareils hors ligne
    List<Device> findByIsOnlineFalse();

    // Trouver par véhicule et type
    List<Device> findByVehicleIdAndType(Long vehicleId, Device.DeviceType type);

    // Trouver par véhicule et statut
    List<Device> findByVehicleIdAndStatus(Long vehicleId, Device.DeviceStatus status);

    // Trouver les appareils avec batterie faible
    @Query("SELECT d FROM Device d WHERE d.batteryLevel <= :threshold")
    List<Device> findDevicesWithLowBattery(@Param("threshold") Integer threshold);

    // Trouver les appareils non vus récemment
    @Query("SELECT d FROM Device d WHERE d.lastSeen < :threshold")
    List<Device> findDevicesNotSeenRecently(@Param("threshold") java.time.LocalDateTime threshold);

    // Vérifier si un IMEI existe
    boolean existsByImei(String imei);

    // Compter les appareils par véhicule
    long countByVehicleId(Long vehicleId);

    // Compter les appareils en ligne par véhicule
    long countByVehicleIdAndIsOnlineTrue(Long vehicleId);

    // Trouver les appareils par organisation (via véhicule)
    @Query("SELECT d FROM Device d JOIN d.vehicle v WHERE v.organizationId = :organizationId")
    List<Device> findDevicesByOrganization(@Param("organizationId") String organizationId);

    // Trouver les appareils actifs par organisation
    @Query("SELECT d FROM Device d JOIN d.vehicle v WHERE v.organizationId = :organizationId AND d.status = 'ACTIVE'")
    List<Device> findActiveDevicesByOrganization(@Param("organizationId") String organizationId);
} 