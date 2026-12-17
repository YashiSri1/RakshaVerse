package com.rakshaverse.dto;

import java.time.Instant;

public record TrustedContactResponse(
    Long id,
    Long userId,
    String contactName,
    String phone,
    String relationship,
    Integer priorityOrder,
    Instant createdAt
) {}
