package com.fleet360.api.controller;

import com.fleet360.api.entity.User;
import com.fleet360.api.repository.UserRepository;
import com.fleet360.api.security.ClerkJwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ClerkJwtTokenProvider tokenProvider;

    /**
     * Endpoint pour enregistrer un nouvel utilisateur depuis Clerk
     */
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody Map<String, Object> request) {
        try {
            String clerkUserId = (String) request.get("clerkUserId");
            String organizationId = (String) request.get("organizationId");
            String email = (String) request.get("email");
            String firstName = (String) request.get("firstName");
            String lastName = (String) request.get("lastName");
            String role = (String) request.get("role");
            String clientType = (String) request.get("clientType");

            // Vérifier si l'utilisateur existe déjà
            if (userRepository.existsByClerkUserId(clerkUserId)) {
                return ResponseEntity.badRequest().body(Map.of("error", "User already exists"));
            }

            // Créer le nouvel utilisateur
            User user = new User();
            user.setClerkUserId(clerkUserId);
            user.setOrganizationId(organizationId);
            user.setEmail(email);
            user.setFirstName(firstName);
            user.setLastName(lastName);
            user.setRole(User.UserRole.valueOf(role.toUpperCase()));
            user.setClientType(User.ClientType.valueOf(clientType.toUpperCase()));
            user.setIsActive(true);
            user.setCreatedAt(LocalDateTime.now());
            user.setUpdatedAt(LocalDateTime.now());

            User savedUser = userRepository.save(user);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "User registered successfully");
            response.put("userId", savedUser.getId());
            response.put("clerkUserId", savedUser.getClerkUserId());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Endpoint pour vérifier l'authentification
     */
    @GetMapping("/verify")
    public ResponseEntity<?> verifyAuth(@RequestHeader("Authorization") String authHeader) {
        try {
            String token = tokenProvider.extractTokenFromHeader(authHeader);
            
            if (token == null || !tokenProvider.validateToken(token)) {
                return ResponseEntity.status(401).body(Map.of("error", "Invalid token"));
            }

            String clerkUserId = tokenProvider.getClerkUserIdFromToken(token);
            String organizationId = tokenProvider.getOrganizationIdFromToken(token);

            // Chercher l'utilisateur dans notre base
            var userOpt = userRepository.findByClerkUserId(clerkUserId);
            
            if (userOpt.isEmpty()) {
                return ResponseEntity.status(404).body(Map.of("error", "User not found in database"));
            }

            User user = userOpt.get();
            
            Map<String, Object> response = new HashMap<>();
            response.put("authenticated", true);
            response.put("userId", user.getId());
            response.put("clerkUserId", user.getClerkUserId());
            response.put("organizationId", user.getOrganizationId());
            response.put("email", user.getEmail());
            response.put("role", user.getRole());
            response.put("clientType", user.getClientType());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", "Authentication failed"));
        }
    }

    /**
     * Endpoint pour mettre à jour les informations utilisateur
     */
    @PutMapping("/user/{clerkUserId}")
    public ResponseEntity<?> updateUser(@PathVariable String clerkUserId, @RequestBody Map<String, Object> request) {
        try {
            var userOpt = userRepository.findByClerkUserId(clerkUserId);
            
            if (userOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            User user = userOpt.get();
            
            // Mettre à jour les champs autorisés
            if (request.containsKey("firstName")) {
                user.setFirstName((String) request.get("firstName"));
            }
            if (request.containsKey("lastName")) {
                user.setLastName((String) request.get("lastName"));
            }
            if (request.containsKey("phoneNumber")) {
                user.setPhoneNumber((String) request.get("phoneNumber"));
            }
            if (request.containsKey("role")) {
                user.setRole(User.UserRole.valueOf(((String) request.get("role")).toUpperCase()));
            }
            if (request.containsKey("clientType")) {
                user.setClientType(User.ClientType.valueOf(((String) request.get("clientType")).toUpperCase()));
            }

            user.setUpdatedAt(LocalDateTime.now());
            User updatedUser = userRepository.save(user);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "User updated successfully");
            response.put("userId", updatedUser.getId());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
} 