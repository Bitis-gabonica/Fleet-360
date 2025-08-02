package com.fleet360.api.service;

import com.fleet360.api.entity.User;
import com.fleet360.api.repository.UserRepository;
import com.fleet360.api.security.ClerkJwtTokenProvider;
import com.fleet360.api.dto.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ClerkJwtTokenProvider clerkJwtTokenProvider;

    /**
     * Créer ou mettre à jour un utilisateur depuis Clerk
     */
    public User createOrUpdateUserFromClerk(String clerkUserId, String organizationId, String email, 
                                          String firstName, String lastName, String role, String clientType) {
        
        Optional<User> existingUser = userRepository.findByClerkUserId(clerkUserId);
        
        if (existingUser.isPresent()) {
            User user = existingUser.get();
            user.setEmail(email);
            user.setFirstName(firstName);
            user.setLastName(lastName);
            user.setRole(User.UserRole.valueOf(role.toUpperCase()));
            user.setClientType(User.ClientType.valueOf(clientType.toUpperCase()));
            user.setOrganizationId(organizationId);
            user.setUpdatedAt(LocalDateTime.now());
            return userRepository.save(user);
        } else {
            User newUser = new User();
            newUser.setClerkUserId(clerkUserId);
            newUser.setOrganizationId(organizationId);
            newUser.setEmail(email);
            newUser.setFirstName(firstName);
            newUser.setLastName(lastName);
            newUser.setRole(User.UserRole.valueOf(role.toUpperCase()));
            newUser.setClientType(User.ClientType.valueOf(clientType.toUpperCase()));
            newUser.setCreatedAt(LocalDateTime.now());
            newUser.setUpdatedAt(LocalDateTime.now());
            return userRepository.save(newUser);
        }
    }

    /**
     * Trouver un utilisateur par son ID Clerk
     */
    public Optional<User> findByClerkUserId(String clerkUserId) {
        return userRepository.findByClerkUserId(clerkUserId);
    }

    /**
     * Trouver un utilisateur par son email
     */
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    /**
     * Trouver tous les utilisateurs d'une organisation
     */
    public List<User> findByOrganizationId(String organizationId) {
        return userRepository.findByOrganizationId(organizationId);
    }

    /**
     * Trouver les utilisateurs par rôle dans une organisation
     */
    public List<User> findByOrganizationIdAndRole(String organizationId, String role) {
        return userRepository.findByOrganizationIdAndRole(organizationId, User.UserRole.valueOf(role.toUpperCase()));
    }

    /**
     * Compter les utilisateurs d'une organisation
     */
    public long countByOrganizationId(String organizationId) {
        return userRepository.countByOrganizationId(organizationId);
    }

    /**
     * Mettre à jour les informations d'un utilisateur
     */
    public User updateUser(String clerkUserId, User userDetails) {
        Optional<User> userOpt = userRepository.findByClerkUserId(clerkUserId);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setFirstName(userDetails.getFirstName());
            user.setLastName(userDetails.getLastName());
            user.setRole(userDetails.getRole());
            user.setClientType(userDetails.getClientType());
            user.setUpdatedAt(LocalDateTime.now());
            return userRepository.save(user);
        }
        throw new RuntimeException("Utilisateur non trouvé: " + clerkUserId);
    }

    /**
     * Supprimer un utilisateur
     */
    public void deleteUser(String clerkUserId) {
        Optional<User> user = userRepository.findByClerkUserId(clerkUserId);
        user.ifPresent(userRepository::delete);
    }

    /**
     * Vérifier si un utilisateur existe
     */
    public boolean existsByClerkUserId(String clerkUserId) {
        return userRepository.existsByClerkUserId(clerkUserId);
    }

    /**
     * Vérifier si un email existe dans une organisation
     */
    public boolean existsByEmailAndOrganizationId(String email, String organizationId) {
        return userRepository.existsByEmailAndOrganizationId(email, organizationId);
    }

    /**
     * Récupérer les informations utilisateur depuis Clerk API
     */
    public Mono<UserInfo> getUserInfoFromClerk(String clerkUserId) {
        return clerkJwtTokenProvider.getUserFromClerkApi(clerkUserId)
                .map(userData -> {
                    UserInfo userInfo = new UserInfo();
                    userInfo.setId(clerkUserId);
                    userInfo.setEmail((String) userData.get("email_addresses"));
                    userInfo.setFirstName((String) userData.get("first_name"));
                    userInfo.setLastName((String) userData.get("last_name"));
                    userInfo.setRole((String) userData.get("public_metadata"));
                    return userInfo;
                });
    }
} 