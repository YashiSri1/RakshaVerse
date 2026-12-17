package com.rakshaverse.controller;

import com.rakshaverse.dto.ApiResponse;
import com.rakshaverse.dto.CampusRequest;
import com.rakshaverse.dto.CampusResponse;
import com.rakshaverse.service.CampusService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/campuses")
public class CampusController {

    private final CampusService campusService;

    public CampusController(CampusService campusService) {
        this.campusService = campusService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CampusResponse>>> listActive() {
        return ResponseEntity.ok(ApiResponse.ok("Campuses fetched", campusService.listActive()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CampusResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Campus fetched", campusService.getById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CampusResponse>> create(@Valid @RequestBody CampusRequest request) {
        CampusResponse created = campusService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Campus created", created));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CampusResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody CampusRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Campus updated", campusService.update(id, request)));
    }
}
