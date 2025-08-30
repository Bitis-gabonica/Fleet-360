package com.fleet360.api.controller;


import com.fleet360.api.dto.request.CreateAbonnementRequest;
import com.fleet360.api.dto.response.AbonnementResponse;
import com.fleet360.api.entity.User;
import com.fleet360.api.service.AbonnementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/abonnement")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AbonnementController {

private final AbonnementService abonnementService;

@GetMapping
    public ResponseEntity<List<AbonnementResponse>> findAllAbonnements(@AuthenticationPrincipal User user) {

        List<AbonnementResponse> abonnements = abonnementService.findAllAbonnements(user.getId());

        return new ResponseEntity<>(abonnements, HttpStatus.OK);


    }

    @PostMapping("/{id}")
    public ResponseEntity<AbonnementResponse> createAbonment(@RequestBody CreateAbonnementRequest createAbonnementRequest, @AuthenticationPrincipal User user,@PathVariable Long id ) {

    AbonnementResponse abonnementResponse=abonnementService.createAbonnement(createAbonnementRequest,id,user.getId());
    return new ResponseEntity<>(abonnementResponse, HttpStatus.CREATED);
    }



}
