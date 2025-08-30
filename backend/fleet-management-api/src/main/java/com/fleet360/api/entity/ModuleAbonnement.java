package com.fleet360.api.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
@Entity
@Table(name = "modules")
public class ModuleAbonnement {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank @Column(name = "code", nullable = false, length = 64)
    private ModuleType code; // ex: GPS_TRACKING, MAINTENANCE, FUEL, ADVANCED_MONITORING


    @Column(name = "description", length = 1024)
    private String description;

    @NotNull @Column(name = "base_price_monthly_xof", nullable = false)
    private Long basePriceMonthlyXof; //

    @NotNull @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;


    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public enum ModuleType{
        GPS_TRACKING,FUEL_TRACKING,TIRE_TRACKING,CAMERA_TRACKING,API_MULTIUSERS

    }
}




