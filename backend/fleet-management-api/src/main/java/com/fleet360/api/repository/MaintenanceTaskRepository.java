package com.fleet360.api.repository;
import com.fleet360.api.entity.MaintenanceTask;
import com.fleet360.api.entity.MaintenanceTask.Status;
import com.fleet360.api.entity.MaintenanceTask.Priority;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MaintenanceTaskRepository extends JpaRepository<MaintenanceTask, Long> {

    // Scope par user via vehicle.user.id (adapter si tu préfères organizationId)
    List<MaintenanceTask> findByVehicleUserId(Long userId);

    // Filtres simples
    List<MaintenanceTask> findByVehicleUserIdAndStatus(Long userId, Status status);
    List<MaintenanceTask> findByVehicleUserIdAndPriority(Long userId, Priority priority);

    // Recherche texte naïve (si tu veux du LIKE, fais une @Query)
}