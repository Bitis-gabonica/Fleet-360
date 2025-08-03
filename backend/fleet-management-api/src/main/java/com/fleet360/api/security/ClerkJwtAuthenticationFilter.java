package com.fleet360.api.security;

import com.fleet360.api.entity.User;
import com.fleet360.api.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
// Temporairement désactivé pour les tests
// import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Optional;

// Temporairement désactivé pour les tests
// @Component
public class ClerkJwtAuthenticationFilter extends OncePerRequestFilter {

    private final ClerkJwtTokenProvider tokenProvider;
    private final UserRepository userRepository;

    public ClerkJwtAuthenticationFilter(ClerkJwtTokenProvider tokenProvider, UserRepository userRepository) {
        this.tokenProvider = tokenProvider;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        
        // Skip JWT authentication for public endpoints
        String requestURI = request.getRequestURI();
        if (requestURI.startsWith("/api/test/") || 
            requestURI.startsWith("/actuator/") || 
            requestURI.equals("/api/auth/register") || 
            requestURI.equals("/api/auth/verify")) {
            filterChain.doFilter(request, response);
            return;
        }
        
        try {
            String jwt = getJwtFromRequest(request);

            if (StringUtils.hasText(jwt) && tokenProvider.validateToken(jwt)) {
                String clerkUserId = tokenProvider.getClerkUserIdFromToken(jwt);
                String organizationId = tokenProvider.getOrganizationIdFromToken(jwt);

                if (StringUtils.hasText(clerkUserId)) {
                    // Chercher l'utilisateur dans notre base de données
                    Optional<User> userOpt = userRepository.findByClerkUserId(clerkUserId);
                    
                    if (userOpt.isPresent()) {
                        User user = userOpt.get();
                        
                        // Créer l'authentification
                        UsernamePasswordAuthenticationToken authentication = 
                            new UsernamePasswordAuthenticationToken(
                                user, 
                                null, 
                                new ArrayList<>()
                            );
                        
                        SecurityContextHolder.getContext().setAuthentication(authentication);
                    } else {
                        // Utilisateur non trouvé dans notre base - créer un utilisateur temporaire
                        // ou rejeter la requête selon la logique métier
                        logger.warn("User not found in database for Clerk ID: " + clerkUserId);
                    }
                }
            }
        } catch (Exception ex) {
            logger.error("Could not set user authentication in security context", ex);
        }

        filterChain.doFilter(request, response);
    }

    private String getJwtFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        return tokenProvider.extractTokenFromHeader(bearerToken);
    }
} 