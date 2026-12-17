package com.rakshaverse.dto;

import com.rakshaverse.model.ResourceType;
import jakarta.validation.constraints.*;

public record SafetyResourceRequest(
    @NotBlank(message = "Resource name is required")
    @Size(min = 2, max = 150)
    String name,

    @NotNull(message = "Resource type is required")
    ResourceType type,

    @NotBlank(message = "Address is required")
    @Size(min = 4, max = 255)
    String address,

    @NotNull(message = "Latitude is required")
    @DecimalMin(value = "-90.0")
    @DecimalMax(value = "90.0")
    Double latitude,

    @NotNull(message = "Longitude is required")
    @DecimalMin(value = "-180.0")
    @DecimalMax(value = "180.0")
    Double longitude,

    @Size(max = 40)
    String phone,

    @Size(max = 80)
    String openHours
) {}
