package com.fleet360.api.repository;

import com.fleet360.api.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Trouver par Clerk User ID
    Optional<User> findByClerkUserId(String clerkUserId);

    // Trouver par email
    Optional<User> findByEmail(String email);

    // Trouver par organisation
    List<User> findByOrganizationId(String organizationId);

    // Trouver par organisation et rôle
    List<User> findByOrganizationIdAndRole(String organizationId, User.UserRole role);

    // Trouver par organisation et statut actif
    List<User> findByOrganizationIdAndIsActiveTrue(String organizationId);

    // Vérifier si un utilisateur existe par Clerk User ID
    boolean existsByClerkUserId(String clerkUserId);

    // Vérifier si un email existe dans une organisation
    boolean existsByEmailAndOrganizationId(String email, String organizationId);

    // Trouver le dernier utilisateur connecté par organisation
    @Query("SELECT u FROM User u WHERE u.organizationId = :organizationId AND u.lastLogin IS NOT NULL ORDER BY u.lastLogin DESC")
    List<User> findRecentUsersByOrganization(@Param("organizationId") String organizationId);

    // Compter les utilisateurs par organisation
    long countByOrganizationId(String organizationId);

    // Compter les utilisateurs actifs par organisation
    long countByOrganizationIdAndIsActiveTrue(String organizationId);
} 