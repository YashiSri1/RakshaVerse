package com.rakshaverse.dto;

import com.rakshaverse.model.Role;
import java.time.Instant;

public record UserResponse(
    Long id,
    String name,
    String email,
    String phone,
    Role role,
    String campusName,
    String hostelBlock,
    String emergencyNote,
    Instant createdAt
) {}
