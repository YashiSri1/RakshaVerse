package com.rakshaverse.dto;

import com.rakshaverse.model.VerificationStatus;
import jakarta.validation.constraints.NotNull;

public record IncidentStatusUpdateRequest(
    @NotNull(message = "Verification status is required")
    VerificationStatus verificationStatus
) {}
