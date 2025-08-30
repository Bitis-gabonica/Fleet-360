package com.fleet360.api.repository;

import com.fleet360.api.entity.Telemetry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface TelemetryRepository extends JpaRepository<Telemetry, Long> {

    // Trouver par véhicule
    List<Telemetry> findByVehicleId(Long vehicleId);

    // Trouver par appareil
    List<Telemetry> findByDeviceId(Long deviceId);

    // Trouver par véhicule et période
    List<Telemetry> findByVehicleIdAndTimestampBetween(Long vehicleId, LocalDateTime start, LocalDateTime end);

    // Trouver la dernière télémétrie par véhicule
    @Query("SELECT t FROM Telemetry t WHERE t.vehicleId = :vehicleId ORDER BY t.timestamp DESC")
    List<Telemetry> findLatestTelemetryByVehicle(@Param("vehicleId") Long vehicleId);

    // Trouver la dernière télémétrie par véhicule (limite 1)
    @Query("SELECT t FROM Telemetry t WHERE t.vehicleId = :vehicleId ORDER BY t.timestamp DESC")
    Optional<Telemetry> findLatestTelemetryByVehicleLimit1(@Param("vehicleId") Long vehicleId);

    // Trouver par véhicule et vitesse supérieure à un seuil
    @Query("SELECT t FROM Telemetry t WHERE t.vehicleId = :vehicleId AND t.speed > :speedThreshold")
    List<Telemetry> findTelemetryByVehicleAndSpeedThreshold(@Param("vehicleId") Long vehicleId, @Param("speedThreshold") Double speedThreshold);

    // Trouver par véhicule et niveau de carburant faible
    @Query("SELECT t FROM Telemetry t WHERE t.vehicleId = :vehicleId AND t.fuelLevel <= :fuelThreshold")
    List<Telemetry> findTelemetryByVehicleAndLowFuel(@Param("vehicleId") Long vehicleId, @Param("fuelThreshold") Double fuelThreshold);

    // Trouver par véhicule et température moteur élevée
    @Query("SELECT t FROM Telemetry t WHERE t.vehicleId = :vehicleId AND t.engineTemperature > :tempThreshold")
    List<Telemetry> findTelemetryByVehicleAndHighEngineTemp(@Param("vehicleId") Long vehicleId, @Param("tempThreshold") Double tempThreshold);

    // Trouver par véhicule et pression des pneus faible
    @Query("SELECT t FROM Telemetry t WHERE t.vehicleId = :vehicleId AND (t.tirePressureFL <= :pressureThreshold OR t.tirePressureFR <= :pressureThreshold OR t.tirePressureRL <= :pressureThreshold OR t.tirePressureRR <= :pressureThreshold)")
    List<Telemetry> findTelemetryByVehicleAndLowTirePressure(@Param("vehicleId") Long vehicleId, @Param("pressureThreshold") Double pressureThreshold);

    // Compter les enregistrements par véhicule
    long countByVehicleId(Long vehicleId);

    // Compter les enregistrements par véhicule et période
    long countByVehicleIdAndTimestampBetween(Long vehicleId, LocalDateTime start, LocalDateTime end);

    // Trouver les télémétries par organisation (via véhicule)
    @Query("SELECT t FROM Telemetry t JOIN Vehicle v ON t.vehicleId = v.id WHERE v.organizationId = :organizationId")
    List<Telemetry> findTelemetryByOrganization(@Param("organizationId") String organizationId);

    // Trouver les télémétries récentes par organisation
    @Query("SELECT t FROM Telemetry t JOIN Vehicle v ON t.vehicleId = v.id WHERE v.organizationId = :organizationId AND t.timestamp >= :since ORDER BY t.timestamp DESC")
    List<Telemetry> findRecentTelemetryByOrganization(@Param("organizationId") String organizationId, @Param("since") LocalDateTime since);

    // Trouver les alertes de télémétrie par organisation
    @Query("SELECT t FROM Telemetry t JOIN Vehicle v ON t.vehicleId = v.id WHERE v.organizationId = :organizationId AND (t.fuelLevel <= :fuelThreshold OR t.engineTemperature > :tempThreshold OR t.speed > :speedThreshold)")
    List<Telemetry> findTelemetryAlertsByOrganization(@Param("organizationId") String organizationId, 
                                                      @Param("fuelThreshold") Double fuelThreshold,
                                                      @Param("tempThreshold") Double tempThreshold,
                                                      @Param("speedThreshold") Double speedThreshold);

    List<Telemetry> findByVehicleIdAndTimestampBetweenOrderByTimestamp(
            Long vehicleId, LocalDateTime start, LocalDateTime end);

} 