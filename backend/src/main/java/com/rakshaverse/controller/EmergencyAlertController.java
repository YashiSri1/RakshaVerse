package com.rakshaverse.controller;

import com.rakshaverse.dto.ApiResponse;
import com.rakshaverse.dto.EmergencyAlertRequest;
import com.rakshaverse.dto.EmergencyAlertResponse;
import com.rakshaverse.dto.EmergencyAlertStatusRequest;
import com.rakshaverse.service.EmergencyAlertService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
public class EmergencyAlertController {

    private final EmergencyAlertService alertService;

    public EmergencyAlertController(EmergencyAlertService alertService) {
        this.alertService = alertService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<EmergencyAlertResponse>> trigger(
            Authentication authentication,
            @Valid @RequestBody EmergencyAlertRequest request
    ) {
        EmergencyAlertResponse created = alertService.triggerAlert(authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Emergency alert triggered", created));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<EmergencyAlertResponse>>> listMyAlerts(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Emergency alerts fetched", alertService.listMyAlerts(authentication.getName())));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<EmergencyAlertResponse>> updateStatus(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody EmergencyAlertStatusRequest request
    ) {
        EmergencyAlertResponse updated = alertService.updateStatus(authentication.getName(), id, request);
        return ResponseEntity.ok(ApiResponse.ok("Alert status updated", updated));
    }
}
