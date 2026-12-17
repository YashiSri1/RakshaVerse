package com.rakshaverse.dto;

import java.time.Instant;

public record CampusResponse(
    Long id,
    String name,
    String code,
    String city,
    String address,
    Double latitude,
    Double longitude,
    String securityPhone,
    String wardenPhone,
    String escortHours,
    boolean active,
    Instant createdAt
) {}
