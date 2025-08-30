package com.fleet360.api.controller;

import com.fleet360.api.dto.request.OnBoardingDtoRequest;
import com.fleet360.api.dto.response.OnBoardingResponseDto;
import com.fleet360.api.security.ClerkJwtTokenProvider;
import com.fleet360.api.service.OnBoardingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/onboarding")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class OnBoardingController {


    private final ClerkJwtTokenProvider clerkJwtTokenProvider;
    private final OnBoardingService onBoardingService;

    @PostMapping
    public ResponseEntity<OnBoardingResponseDto> processOnBoarding(
            @RequestBody OnBoardingDtoRequest dto
    ) {
        String userId = "test-user"; // temporaire
        OnBoardingResponseDto response = onBoardingService.processOnBoarding(dto, userId);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }






}
