package com.rakshaverse.dto;

import com.rakshaverse.model.CampusIncidentStatus;
import com.rakshaverse.model.IncidentSeverity;
import java.time.Instant;

public record CampusIncidentResponse(
    Long id,
    Long campusId,
    String campusName,
    Long reporterUserId,
    String title,
    String category,
    String zoneName,
    String description,
    IncidentSeverity severity,
    CampusIncidentStatus status,
    String resolutionNote,
    Instant createdAt,
    Instant updatedAt
) {}
