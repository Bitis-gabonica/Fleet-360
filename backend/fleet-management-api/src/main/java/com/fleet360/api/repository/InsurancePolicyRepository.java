// InsurancePolicyRepository.java
package com.fleet360.api.repository;

import com.fleet360.api.entity.InsurancePolicy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface InsurancePolicyRepository extends JpaRepository<InsurancePolicy, Long> {

    // Dernière police d’un véhicule (pour récupérer un drivingScore éventuel)
    Optional<InsurancePolicy> findTopByVehicleIdOrderByStartDateDesc(Long vehicleId);

    // Toutes les polices pour un user via la relation vehicle.user.id
    @Query("""
           select p from InsurancePolicy p
           join p.vehicle v
           join v.user u
           where u.id = :userId
           """)
    List<InsurancePolicy> findByVehicleUserId(Long userId);
}
