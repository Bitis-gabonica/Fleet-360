package com.fleet360.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@ComponentScan(basePackages = "com.fleet360.api")
@EnableAsync
@EnableScheduling
public class FleetManagementApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(FleetManagementApiApplication.class, args);
    }
} 