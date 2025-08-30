package com.fleet360.api.repository;

import com.fleet360.api.entity.Technician;
import com.fleet360.api.entity.Technician.Status;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TechnicianRepository extends JpaRepository<Technician, Long> {
    List<Technician> findByStatus(Status status);
}