package com.rakshaverse.dto;

import com.rakshaverse.model.ResourceType;

public record SafetyResourceResponse(
    Long id,
    String name,
    ResourceType type,
    String address,
    Double latitude,
    Double longitude,
    String phone,
    String openHours
) {}
