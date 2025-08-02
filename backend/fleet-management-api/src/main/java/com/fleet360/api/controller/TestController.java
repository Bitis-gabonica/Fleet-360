package com.fleet360.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "OK");
        response.put("timestamp", LocalDateTime.now());
        response.put("message", "Fleet Management API is running!");
        response.put("version", "1.0.0");
        return response;
    }

    @GetMapping("/entities")
    public Map<String, Object> entities() {
        Map<String, Object> response = new HashMap<>();
        response.put("entities", new String[]{
            "User", "Vehicle", "Device", "Telemetry", "Driver"
        });
        response.put("message", "All entities are configured");
        return response;
    }
} 