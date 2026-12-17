package com.rakshaverse.controller;

import com.rakshaverse.dto.ApiResponse;
import com.rakshaverse.dto.JourneyRequest;
import com.rakshaverse.dto.JourneyResponse;
import com.rakshaverse.dto.JourneyStatusUpdateRequest;
import com.rakshaverse.service.JourneyService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/journeys")
public class JourneyController {

    private final JourneyService journeyService;

    public JourneyController(JourneyService journeyService) {
        this.journeyService = journeyService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<JourneyResponse>> create(
            Authentication authentication,
            @Valid @RequestBody JourneyRequest request
    ) {
        JourneyResponse created = journeyService.create(authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Journey saved", created));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<JourneyResponse>>> listMine(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Journeys fetched", journeyService.listForUser(authentication.getName())));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<JourneyResponse>> getById(
            Authentication authentication,
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Journey fetched", journeyService.getById(authentication.getName(), id)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<JourneyResponse>> updateStatus(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody JourneyStatusUpdateRequest request
    ) {
        JourneyResponse updated = journeyService.updateStatus(authentication.getName(), id, request);
        return ResponseEntity.ok(ApiResponse.ok("Journey status updated", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(Authentication authentication, @PathVariable Long id) {
        journeyService.delete(authentication.getName(), id);
        return ResponseEntity.ok(ApiResponse.ok("Journey removed", null));
    }
}
