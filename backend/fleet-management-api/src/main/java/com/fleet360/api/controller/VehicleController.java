package com.fleet360.api.controller;

import com.fleet360.api.Mappers.VehicleMapper;
import com.fleet360.api.dto.request.VehicleDto2;
import com.fleet360.api.dto.response.GetAllVehiclesDto;
import com.fleet360.api.dto.response.MonitoringGpsDtoResponse;
import com.fleet360.api.dto.response.VehicleResponseDto;
import com.fleet360.api.entity.User;
import com.fleet360.api.entity.Vehicle;
import com.fleet360.api.service.VehicleService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vehicles")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class VehicleController {

    private final VehicleService vehicleService;

    @GetMapping
    public ResponseEntity<Page<GetAllVehiclesDto>> getAllVehicles(
            @RequestParam Integer page,
            @RequestParam Integer size,
            @AuthenticationPrincipal User user) {

        Pageable pageable = PageRequest.of(page, size);
        Page<GetAllVehiclesDto> vehicles = vehicleService.findAllByUserId(user.getId(), pageable);
        return new ResponseEntity<>(vehicles, HttpStatus.OK);
    }

    // On évite le conflit avec /{id} en nommant la route explicitement
    @GetMapping("/status/{status}")
    public ResponseEntity<Page<GetAllVehiclesDto>> getAllVehiclesByStatus(
            @RequestParam Integer page,
            @RequestParam Integer size,
            @AuthenticationPrincipal User user,
            @PathVariable Vehicle.VehicleStatus status) {

        Pageable pageable = PageRequest.of(page, size);
        Page<GetAllVehiclesDto> vehicles =
                vehicleService.findAllByUserIdAndStatus(user.getId(), status, pageable);
        return ResponseEntity.ok(vehicles);
    }

    @GetMapping("/{id}")
    public ResponseEntity<VehicleResponseDto> findVehicleById(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {

        return vehicleService.findVehicleByIdAndUserId(id, user.getId())
                .map(v -> ResponseEntity.ok(VehicleMapper.INSTANCE.toResponseDto(v)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<VehicleDto2> saveVehicle(
            @RequestBody VehicleDto2 dto,
            @AuthenticationPrincipal User user) {

        Vehicle entity = dto.toEntity();
        entity.setUser(user);
        Vehicle saved = vehicleService.save(entity);
        return ResponseEntity.status(HttpStatus.CREATED).body(VehicleDto2.toDto(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVehicleByIdAndUserId(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {

        vehicleService.deleteVehicleByIdAndUserId(id, user.getId());
        return ResponseEntity.noContent().build(); // 204
    }


    @GetMapping("/registrationNumber/{registrationNumber}")
    public ResponseEntity<MonitoringGpsDtoResponse> findVehicleByRegistrationNumberAndUserId(@PathVariable String registrationNumber, @AuthenticationPrincipal User user) {

        Vehicle vehicle = vehicleService.findVehicleByRegistrationNumberAndUserId(registrationNumber,user.getId()).orElseThrow(null);
        if (vehicle == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return ResponseEntity.ok(VehicleMapper.INSTANCE.toMonitoringGpsDtoResponse(vehicle));

    }

    @GetMapping("/tracking")
    public ResponseEntity<List<MonitoringGpsDtoResponse>> findAllVehiclesByTelemetryAndUserId(
            @AuthenticationPrincipal User user) {

        List<Vehicle> vehicles = vehicleService.findAllByUserId(user.getId());

        List<MonitoringGpsDtoResponse> monitoring = vehicles.stream()
                .map(VehicleMapper.INSTANCE::toMonitoringGpsDtoResponse)
                .toList();

        return new ResponseEntity<>(monitoring, HttpStatus.OK);
    }

}


