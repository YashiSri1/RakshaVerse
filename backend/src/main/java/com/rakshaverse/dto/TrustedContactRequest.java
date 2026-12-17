package com.rakshaverse.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record TrustedContactRequest(
    @NotBlank(message = "Contact name is required")
    @Size(min = 2, max = 100)
    String contactName,

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+\\d\\s-]{8,20}$", message = "Phone number format is invalid")
    String phone,

    @NotBlank(message = "Relationship is required")
    @Size(min = 2, max = 60)
    String relationship,

    @Min(value = 1, message = "Priority must be at least 1")
    @Max(value = 5, message = "Priority cannot exceed 5")
    Integer priorityOrder
) {}
