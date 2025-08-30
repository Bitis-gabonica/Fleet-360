package com.fleet360.api.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class CreateAbonnementRequest {

    @NotNull(message = "L'ID du véhicule est obligatoire")
    @Positive(message = "L'ID du véhicule doit être positif")
    private Long vehicleId;

    @NotNull(message = "La date de début est obligatoire")
    private LocalDateTime startAt;

    @NotNull(message = "La date de fin est obligatoire")
    @Future(message = "La date de fin doit être dans le futur")
    private LocalDateTime endAt;

    private Float reduction = 0.0f;

    @Valid
    @NotNull(message = "Au moins un module doit être sélectionné")
    private List<AbonnementItemRequest> modules;










}
