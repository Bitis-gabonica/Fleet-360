// InsurancePartnerRepository.java
package com.fleet360.api.repository;

import com.fleet360.api.entity.InsurancePartner;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface InsurancePartnerRepository extends JpaRepository<InsurancePartner, Long> {
    Optional<InsurancePartner> findByCode(String code);
}
