package com.rakshaverse.controller;

import com.rakshaverse.dto.ApiResponse;
import com.rakshaverse.dto.LocationShareRequest;
import com.rakshaverse.dto.LocationShareResponse;
import com.rakshaverse.dto.LocationUpdateRequest;
import com.rakshaverse.service.LocationShareService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/location-shares")
public class LocationShareController {

    private final LocationShareService locationShareService;

    public LocationShareController(LocationShareService locationShareService) {
        this.locationShareService = locationShareService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<LocationShareResponse>> startSharing(
            Authentication authentication,
            @Valid @RequestBody LocationShareRequest request
    ) {
        LocationShareResponse started = locationShareService.startSharing(authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Consent-based location sharing started", started));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<LocationShareResponse>>> listMyShares(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Location shares fetched", locationShareService.listMyShares(authentication.getName())));
    }

    @PatchMapping("/{id}/coordinates")
    public ResponseEntity<ApiResponse<LocationShareResponse>> updateCoordinates(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody LocationUpdateRequest request
    ) {
        LocationShareResponse updated = locationShareService.updateCoordinates(authentication.getName(), id, request);
        return ResponseEntity.ok(ApiResponse.ok("Location coordinates updated", updated));
    }

    @PatchMapping("/{id}/stop")
    public ResponseEntity<ApiResponse<LocationShareResponse>> stopSharing(
            Authentication authentication,
            @PathVariable Long id
    ) {
        LocationShareResponse stopped = locationShareService.stopSharing(authentication.getName(), id);
        return ResponseEntity.ok(ApiResponse.ok("Location sharing stopped", stopped));
    }
}
