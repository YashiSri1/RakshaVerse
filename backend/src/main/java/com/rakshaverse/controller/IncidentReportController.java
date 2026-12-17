package com.rakshaverse.controller;

import com.rakshaverse.dto.ApiResponse;
import com.rakshaverse.dto.IncidentReportRequest;
import com.rakshaverse.dto.IncidentReportResponse;
import com.rakshaverse.dto.IncidentStatusUpdateRequest;
import com.rakshaverse.service.IncidentReportService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incidents")
public class IncidentReportController {

    private final IncidentReportService incidentService;

    public IncidentReportController(IncidentReportService incidentService) {
        this.incidentService = incidentService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<IncidentReportResponse>> create(
            Authentication authentication,
            @Valid @RequestBody IncidentReportRequest request
    ) {
        IncidentReportResponse created = incidentService.createReport(authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Incident report submitted", created));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<List<IncidentReportResponse>>> listMine(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("User incident reports fetched", incidentService.listMyReports(authentication.getName())));
    }

    @GetMapping("/public")
    public ResponseEntity<ApiResponse<List<IncidentReportResponse>>> listPublic(
            @RequestParam(required = false) String category
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Community incident reports fetched", incidentService.listPublicAnonymized(category)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<IncidentReportResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody IncidentStatusUpdateRequest request
    ) {
        IncidentReportResponse updated = incidentService.updateVerificationStatus(id, request);
        return ResponseEntity.ok(ApiResponse.ok("Incident verification status updated", updated));
    }
}
