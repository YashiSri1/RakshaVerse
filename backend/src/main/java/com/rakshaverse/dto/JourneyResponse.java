package com.rakshaverse.dto;

import com.rakshaverse.model.JourneyStatus;
import java.time.Instant;

public record JourneyResponse(
    Long id,
    Long userId,
    String originName,
    Double originLat,
    Double originLng,
    String destinationName,
    Double destinationLat,
    Double destinationLng,
    String selectedRouteLabel,
    JourneyStatus journeyStatus,
    Instant expectedArrivalAt,
    Instant startedAt,
    Instant completedAt,
    Instant createdAt
) {}
