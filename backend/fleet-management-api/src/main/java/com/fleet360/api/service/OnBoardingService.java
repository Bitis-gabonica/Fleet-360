package com.fleet360.api.service;

import com.fleet360.api.dto.request.OnBoardingDtoRequest;
import com.fleet360.api.dto.response.OnBoardingResponseDto;

public interface OnBoardingService {

    public OnBoardingResponseDto processOnBoarding(OnBoardingDtoRequest request, String userId);


}
