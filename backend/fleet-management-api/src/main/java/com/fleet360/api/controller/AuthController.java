package com.fleet360.api.controller;

import com.fleet360.api.dto.UserInfo;
import com.fleet360.api.entity.User;
import com.fleet360.api.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    /**
     * Enregistrer un nouvel utilisateur
     */
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerUser(@RequestBody Map<String, Object> request) {
        try {
            String clerkUserId = (String) request.get("clerkUserId");
            String organizationId = (String) request.get("organizationId");
            String email = (String) request.get("email");
            String firstName = (String) request.get("firstName");
            String lastName = (String) request.get("lastName");
            String role = (String) request.get("role");
            String clientType = (String) request.get("clientType");

            User user = userService.createOrUpdateUserFromClerk(
                clerkUserId, organizationId, email, firstName, lastName, role, clientType
            );

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Utilisateur enregistré avec succès");
            response.put("user", user);
            response.put("timestamp", LocalDateTime.now());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de l'enregistrement: " + e.getMessage());
            response.put("timestamp", LocalDateTime.now());
            return ResponseEntity.badRequest().body(response);
        }
    }

    /**
     * Vérifier l'authentification d'un utilisateur
     */
    @GetMapping("/verify")
    public ResponseEntity<Map<String, Object>> verifyUser(@RequestParam String clerkUserId) {
        try {
            var userOpt = userService.findByClerkUserId(clerkUserId);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("exists", userOpt.isPresent());
            response.put("timestamp", LocalDateTime.now());
            
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                response.put("user", new UserInfo(
                    user.getClerkUserId(),
                    user.getEmail(),
                    user.getFirstName(),
                    user.getLastName(),
                    user.getRole().toString()
                ));
            }

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de la vérification: " + e.getMessage());
            response.put("timestamp", LocalDateTime.now());
            return ResponseEntity.badRequest().body(response);
        }
    }

    /**
     * Mettre à jour les informations d'un utilisateur
     */
    @PutMapping("/user/{clerkUserId}")
    public ResponseEntity<Map<String, Object>> updateUser(
            @PathVariable String clerkUserId,
            @RequestBody User userDetails) {
        try {
            User updatedUser = userService.updateUser(clerkUserId, userDetails);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Utilisateur mis à jour avec succès");
            response.put("user", updatedUser);
            response.put("timestamp", LocalDateTime.now());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Erreur lors de la mise à jour: " + e.getMessage());
            response.put("timestamp", LocalDateTime.now());
            return ResponseEntity.badRequest().body(response);
        }
    }
} 