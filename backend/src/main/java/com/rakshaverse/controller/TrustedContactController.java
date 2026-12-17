package com.rakshaverse.controller;

import com.rakshaverse.dto.ApiResponse;
import com.rakshaverse.dto.TrustedContactRequest;
import com.rakshaverse.dto.TrustedContactResponse;
import com.rakshaverse.service.TrustedContactService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contacts")
public class TrustedContactController {

    private final TrustedContactService contactService;

    public TrustedContactController(TrustedContactService contactService) {
        this.contactService = contactService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<TrustedContactResponse>>> list(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Trusted contacts fetched", contactService.listForUser(authentication.getName())));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<TrustedContactResponse>> create(
            Authentication authentication,
            @Valid @RequestBody TrustedContactRequest request
    ) {
        TrustedContactResponse created = contactService.create(authentication.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Trusted contact added", created));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<TrustedContactResponse>> update(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody TrustedContactRequest request
    ) {
        TrustedContactResponse updated = contactService.update(authentication.getName(), id, request);
        return ResponseEntity.ok(ApiResponse.ok("Trusted contact updated", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(Authentication authentication, @PathVariable Long id) {
        contactService.delete(authentication.getName(), id);
        return ResponseEntity.ok(ApiResponse.ok("Trusted contact removed", null));
    }
}
