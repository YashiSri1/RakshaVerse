package com.rakshaverse.dto;

import jakarta.validation.constraints.*;

public record LocationShareRequest(
    @NotNull(message = "Contact ID is required")
    Long contactId,

    @NotNull(message = "Latitude is required")
    @DecimalMin(value = "-90.0", message = "Latitude must be >= -90")
    @DecimalMax(value = "90.0", message = "Latitude must be <= 90")
    Double latitude,

    @NotNull(message = "Longitude is required")
    @DecimalMin(value = "-180.0", message = "Longitude must be >= -180")
    @DecimalMax(value = "180.0", message = "Longitude must be <= 180")
    Double longitude,

    @AssertTrue(message = "Explicit user consent is required to start location sharing")
    boolean consentGranted,

    @Min(value = 5, message = "Duration must be at least 5 minutes")
    @Max(value = 480, message = "Duration cannot exceed 480 minutes")
    Integer durationMinutes
) {}
