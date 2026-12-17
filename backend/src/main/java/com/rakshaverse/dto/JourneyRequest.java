package com.rakshaverse.dto;

import jakarta.validation.constraints.*;

public record JourneyRequest(
    @NotBlank(message = "Origin name is required")
    @Size(min = 2, max = 180)
    String originName,

    @NotNull(message = "Origin latitude is required")
    @DecimalMin(value = "-90.0")
    @DecimalMax(value = "90.0")
    Double originLat,

    @NotNull(message = "Origin longitude is required")
    @DecimalMin(value = "-180.0")
    @DecimalMax(value = "180.0")
    Double originLng,

    @NotBlank(message = "Destination name is required")
    @Size(min = 2, max = 180)
    String destinationName,

    @NotNull(message = "Destination latitude is required")
    @DecimalMin(value = "-90.0")
    @DecimalMax(value = "90.0")
    Double destinationLat,

    @NotNull(message = "Destination longitude is required")
    @DecimalMin(value = "-180.0")
    @DecimalMax(value = "180.0")
    Double destinationLng,

    @Size(max = 120)
    String selectedRouteLabel,

    @Min(value = 5, message = "Estimated duration must be at least 5 minutes")
    @Max(value = 720, message = "Estimated duration cannot exceed 720 minutes")
    Integer estimatedMinutes,

    boolean startImmediately
) {}
