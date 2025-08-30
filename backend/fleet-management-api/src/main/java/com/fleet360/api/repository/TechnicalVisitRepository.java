// TechnicalVisitRepository.java
package com.fleet360.api.repository;

import com.fleet360.api.entity.TechnicalVisit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface TechnicalVisitRepository extends JpaRepository<TechnicalVisit, Long> {

    // Dernière visite d’un véhicule. Si tu n’as pas "lastVisit", remplace par "id".
    Optional<TechnicalVisit> findTopByVehicleIdOrderByLastVisitDesc(Long vehicleId);
    // Variante de secours si ton entité n’a pas "lastVisit":
    // Optional<TechnicalVisit> findTopByVehicleIdOrderByIdDesc(Long vehicleId);

    @Query("""
           select tv from TechnicalVisit tv
           join tv.vehicle v
           join v.user u
           where u.id = :userId
           """)
    List<TechnicalVisit> findByVehicleUserId(Long userId);
}
