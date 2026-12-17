package com.rakshaverse.dto;

import com.rakshaverse.model.VerificationStatus;
import java.time.Instant;

public record IncidentReportResponse(
    Long id,
    Long reporterUserId,
    String category,
    String description,
    Double latitude,
    Double longitude,
    VerificationStatus verificationStatus,
    boolean anonymous,
    Instant createdAt
) {}
