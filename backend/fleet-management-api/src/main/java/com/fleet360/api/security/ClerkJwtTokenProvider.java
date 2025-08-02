package com.fleet360.api.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.security.Key;
import java.util.Date;
import java.util.Map;

@Component
public class ClerkJwtTokenProvider {

    @Value("${clerk.jwt.secret}")
    private String jwtSecret;

    @Value("${clerk.jwt.issuer}")
    private String jwtIssuer;

    @Value("${clerk.api.key}")
    private String clerkApiKey;

    @Value("${clerk.api.base-url}")
    private String clerkApiBaseUrl;

    private final WebClient webClient;

    public ClerkJwtTokenProvider() {
        this.webClient = WebClient.builder()
                .baseUrl("https://api.clerk.com/v1")
                .defaultHeader("Authorization", "Bearer " + clerkApiKey)
                .defaultHeader("Content-Type", "application/json")
                .build();
    }

    /**
     * Valide un token JWT Clerk
     */
    public boolean validateToken(String token) {
        try {
            Jwts.parser()
                .setSigningKey(getSigningKey())
                .requireIssuer(jwtIssuer)
                .build()
                .parseClaimsJws(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }

    /**
     * Extrait les claims d'un token JWT
     */
    public Claims getClaimsFromToken(String token) {
        return Jwts.parser()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    /**
     * Extrait l'ID utilisateur Clerk du token
     */
    public String getClerkUserIdFromToken(String token) {
        Claims claims = getClaimsFromToken(token);
        return claims.getSubject();
    }

    /**
     * Extrait l'ID organisation du token
     */
    public String getOrganizationIdFromToken(String token) {
        Claims claims = getClaimsFromToken(token);
        return claims.get("org_id", String.class);
    }

    /**
     * Extrait les métadonnées utilisateur du token
     */
    public Map<String, Object> getUserMetadataFromToken(String token) {
        Claims claims = getClaimsFromToken(token);
        return claims.get("user_metadata", Map.class);
    }

    /**
     * Vérifie si le token a expiré
     */
    public boolean isTokenExpired(String token) {
        try {
            Claims claims = getClaimsFromToken(token);
            return claims.getExpiration().before(new Date());
        } catch (Exception e) {
            return true;
        }
    }

    /**
     * Récupère les informations utilisateur depuis l'API Clerk
     */
    @SuppressWarnings("unchecked")
    public Mono<Map<String, Object>> getUserFromClerkApi(String clerkUserId) {
        return webClient.get()
                .uri("/users/{userId}", clerkUserId)
                .retrieve()
                .bodyToMono(Map.class)
                .map(map -> (Map<String, Object>) map)
                .onErrorReturn(Map.of());
    }

    /**
     * Récupère les informations organisation depuis l'API Clerk
     */
    @SuppressWarnings("unchecked")
    public Mono<Map<String, Object>> getOrganizationFromClerkApi(String organizationId) {
        return webClient.get()
                .uri("/organizations/{orgId}", organizationId)
                .retrieve()
                .bodyToMono(Map.class)
                .map(map -> (Map<String, Object>) map)
                .onErrorReturn(Map.of());
    }

    /**
     * Génère la clé de signature
     */
    private Key getSigningKey() {
        byte[] keyBytes = jwtSecret.getBytes();
        return Keys.hmacShaKeyFor(keyBytes);
    }

    /**
     * Extrait le token du header Authorization
     */
    public String extractTokenFromHeader(String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7);
        }
        return null;
    }
} 