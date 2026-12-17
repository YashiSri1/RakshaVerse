package com.rakshaverse.dto;

import jakarta.validation.constraints.*;

public record IncidentReportRequest(
    @NotBlank(message = "Category is required")
    @Size(min = 2, max = 80)
    String category,

    @NotBlank(message = "Description is required")
    @Size(min = 10, max = 1000, message = "Description must be between 10 and 1000 characters")
    String description,

    @NotNull(message = "Latitude is required")
    @DecimalMin(value = "-90.0")
    @DecimalMax(value = "90.0")
    Double latitude,

    @NotNull(message = "Longitude is required")
    @DecimalMin(value = "-180.0")
    @DecimalMax(value = "180.0")
    Double longitude,

    boolean anonymous
) {}
