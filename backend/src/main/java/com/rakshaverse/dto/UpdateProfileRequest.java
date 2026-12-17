package com.rakshaverse.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100)
    String name,

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+\\d\\s-]{8,20}$", message = "Phone number format is invalid")
    String phone,

    @Size(max = 160, message = "Campus name cannot exceed 160 characters")
    String campusName,

    @Size(max = 120, message = "Hostel block cannot exceed 120 characters")
    String hostelBlock,

    @Size(max = 500, message = "Emergency note cannot exceed 500 characters")
    String emergencyNote
) {}
