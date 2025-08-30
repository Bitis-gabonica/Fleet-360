package com.fleet360.api.controller;

import com.fleet360.api.Mappers.DriverMapper;
import com.fleet360.api.dto.request.AddDriverDtoRequest;
import com.fleet360.api.dto.response.DriverDetailsDtoResponse;
import com.fleet360.api.dto.response.DriverDtoResponse;
import com.fleet360.api.entity.Course;
import com.fleet360.api.entity.Driver;
import com.fleet360.api.entity.User;
import com.fleet360.api.service.DriverService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/driver")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class DriverController {

    private final DriverService driverService;

    @GetMapping
    public ResponseEntity<Page<DriverDtoResponse>> findAllDriversByUserId(
            @RequestParam Integer size,
            @RequestParam Integer page,
            @AuthenticationPrincipal User user) {

        Pageable pageable = PageRequest.of(page, size);
        Page<Driver> drivers = driverService.getDriversByUserId(user.getId(), pageable);

        Page<DriverDtoResponse> driverDtoResponses = drivers.map(DriverMapper.INSTANCE::toDtoResponse);
        return ResponseEntity.ok(driverDtoResponses);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<Page<DriverDtoResponse>> findAllDriversByUserIdAndStatus(
            @RequestParam Integer size,
            @RequestParam Integer page,
            @AuthenticationPrincipal User user,
            @PathVariable Driver.DriverStatus status) {

        Pageable pageable = PageRequest.of(page, size);
        Page<Driver> drivers = driverService.getDriversByStatusAndUserId(status, pageable, user.getId());

        Page<DriverDtoResponse> driverDtoResponses = drivers.map(DriverMapper.INSTANCE::toDtoResponse);
        return ResponseEntity.ok(driverDtoResponses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<DriverDetailsDtoResponse> findDriverByIdandUserId(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {

        return driverService.findDriverByIdAndUserId(id, user.getId())
                .map(d -> ResponseEntity.ok(DriverMapper.INSTANCE.toDtoDetails(d)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<DriverDtoResponse> saveDriver(
            @RequestBody AddDriverDtoRequest addDriverDtoRequest,
            @AuthenticationPrincipal User user) {

        Driver driver = DriverMapper.INSTANCE.toEntityAddRequest(addDriverDtoRequest);
        driver.setUser(user);

        Driver saved = driverService.save(driver);
        return ResponseEntity.status(HttpStatus.CREATED).body(DriverMapper.INSTANCE.toDtoResponse(saved));
    }

    @PutMapping("/{id}/courses")
    public ResponseEntity<DriverDtoResponse> addCourseToDriver(
            @PathVariable Long id,
            @AuthenticationPrincipal User user,
            @RequestBody Course course) {

        return driverService.findDriverByIdAndUserId(id, user.getId())
                .map(driver -> {
                    List<Course> courses = driver.getCourses() != null ? driver.getCourses() : new ArrayList<>();
                    courses.add(course);
                    driver.setCourses(courses);
                    Driver saved = driverService.save(driver);
                    return ResponseEntity.status(HttpStatus.CREATED).body(DriverMapper.INSTANCE.toDtoResponse(saved));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDriverById(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {

        driverService.deleteDriverByIdAndUserId(id, user.getId());
        return ResponseEntity.noContent().build(); // 204
    }
}
