package com.rakshaverse.dto;

import com.rakshaverse.model.JourneyStatus;
import jakarta.validation.constraints.NotNull;

public record JourneyStatusUpdateRequest(
    @NotNull(message = "Journey status is required")
    JourneyStatus journeyStatus
) {}
