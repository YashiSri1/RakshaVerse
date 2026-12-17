package com.rakshaverse.dto;

import com.rakshaverse.model.AlertStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record EmergencyAlertStatusRequest(
    @NotNull(message = "Alert status is required")
    AlertStatus alertStatus,

    @Size(max = 150, message = "AcknowledgedBy cannot exceed 150 characters")
    String acknowledgedBy
) {}
