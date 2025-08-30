package com.fleet360.api.service;

import com.fleet360.api.dto.request.CreateAbonnementRequest;
import com.fleet360.api.dto.response.AbonnementResponse;

import java.util.List;

public interface AbonnementService {



    AbonnementResponse createAbonnement(CreateAbonnementRequest request, Long vehicleId, Long userId);
    List<AbonnementResponse> findAllAbonnements(Long UserId);



    }
