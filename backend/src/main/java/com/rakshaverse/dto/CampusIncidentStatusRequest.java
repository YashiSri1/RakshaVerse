package com.rakshaverse.dto;

import com.rakshaverse.model.CampusIncidentStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CampusIncidentStatusRequest(
    @NotNull(message = "Status is required")
    CampusIncidentStatus status,

    @Size(max = 500)
    String resolutionNote
) {}
