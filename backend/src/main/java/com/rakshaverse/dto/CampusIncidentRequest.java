package com.rakshaverse.dto;

import com.rakshaverse.model.IncidentSeverity;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CampusIncidentRequest(
    @NotNull(message = "Campus ID is required")
    Long campusId,

    @NotBlank(message = "Title is required")
    @Size(min = 5, max = 180)
    String title,

    @NotBlank(message = "Category is required")
    @Size(min = 2, max = 80)
    String category,

    @NotBlank(message = "Zone name is required")
    @Size(min = 2, max = 120)
    String zoneName,

    @NotBlank(message = "Description is required")
    @Size(min = 10, max = 1000)
    String description,

    IncidentSeverity severity
) {}
