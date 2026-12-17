package com.rakshaverse.dto;

import com.rakshaverse.model.SharingStatus;
import java.time.Instant;

public record LocationShareResponse(
    Long id,
    Long userId,
    Long contactId,
    String contactName,
    Double latitude,
    Double longitude,
    SharingStatus sharingStatus,
    boolean consentGranted,
    Instant expiresAt,
    Instant createdAt
) {}
