package com.rakshaverse.dto;

import jakarta.validation.constraints.*;

public record CampusRequest(
    @NotBlank(message = "Campus name is required")
    @Size(min = 3, max = 160)
    String name,

    @NotBlank(message = "Campus code is required")
    @Size(min = 2, max = 40)
    String code,

    @NotBlank(message = "City is required")
    @Size(min = 2, max = 80)
    String city,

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

    @NotBlank(message = "Security phone is required")
    @Size(min = 5, max = 30)
    String securityPhone,

    @Size(max = 30)
    String wardenPhone,

    @Size(max = 80)
    String escortHours
) {}
