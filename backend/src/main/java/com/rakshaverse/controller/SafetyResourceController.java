package com.rakshaverse.controller;

import com.rakshaverse.dto.ApiResponse;
import com.rakshaverse.dto.SafetyResourceRequest;
import com.rakshaverse.dto.SafetyResourceResponse;
import com.rakshaverse.model.ResourceType;
import com.rakshaverse.service.SafetyResourceService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resources")
public class SafetyResourceController {

    private final SafetyResourceService resourceService;

    public SafetyResourceController(SafetyResourceService resourceService) {
        this.resourceService = resourceService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<SafetyResourceResponse>>> list(
            @RequestParam(required = false) ResourceType type
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Safety resources fetched", resourceService.listAll(type)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<SafetyResourceResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Safety resource fetched", resourceService.getById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<SafetyResourceResponse>> create(@Valid @RequestBody SafetyResourceRequest request) {
        SafetyResourceResponse created = resourceService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Safety resource created", created));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<SafetyResourceResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody SafetyResourceRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Safety resource updated", resourceService.update(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        resourceService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Safety resource deleted", null));
    }
}
