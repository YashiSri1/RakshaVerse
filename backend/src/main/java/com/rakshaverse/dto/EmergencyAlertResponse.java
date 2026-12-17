package com.rakshaverse.dto;

import com.rakshaverse.model.AlertStatus;
import java.time.Instant;

public record EmergencyAlertResponse(
    Long id,
    Long userId,
    Double latitude,
    Double longitude,
    AlertStatus alertStatus,
    boolean discreet,
    String note,
    String acknowledgedBy,
    Instant createdAt,
    Instant updatedAt
) {}
