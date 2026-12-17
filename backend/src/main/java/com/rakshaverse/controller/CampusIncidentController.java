package com.rakshaverse.controller;

import com.rakshaverse.dto.ApiResponse;
import com.rakshaverse.dto.CampusIncidentRequest;
import com.rakshaverse.dto.CampusIncidentResponse;
import com.rakshaverse.dto.CampusIncidentStatusRequest;
import com.rakshaverse.model.CampusIncidentStatus;
import com.rakshaverse.service.CampusIncidentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/campus-incidents")
public class CampusIncidentController {

    private final CampusIncidentService campusIncidentService;

    public CampusIncidentController(CampusIncidentService campusIncidentService) {
        this.campusIncidentService = campusIncidentService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CampusIncidentResponse>> create(
            Authentication authentication,
            @Valid @RequestBody CampusIncidentRequest request
    ) {
        CampusIncidentResponse created = campusIncidentService.create(authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Campus incident reported", created));
    }

    @GetMapping("/campus/{campusId}")
    public ResponseEntity<ApiResponse<List<CampusIncidentResponse>>> listByCampus(
            @PathVariable Long campusId,
            @RequestParam(required = false) CampusIncidentStatus status
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Campus incidents fetched", campusIncidentService.listByCampus(campusId, status)));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<List<CampusIncidentResponse>>> listMine(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Your campus reports fetched", campusIncidentService.listMyReports(authentication.getName())));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<CampusIncidentResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody CampusIncidentStatusRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Campus incident status updated", campusIncidentService.updateStatus(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(Authentication authentication, @PathVariable Long id) {
        campusIncidentService.delete(authentication.getName(), id);
        return ResponseEntity.ok(ApiResponse.ok("Campus incident deleted", null));
    }
}
