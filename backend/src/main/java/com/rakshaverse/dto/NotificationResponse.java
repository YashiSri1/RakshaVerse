package com.rakshaverse.dto;

import com.rakshaverse.model.DeliveryStatus;
import com.rakshaverse.model.NotificationChannel;
import com.rakshaverse.model.NotificationType;
import java.time.Instant;

public record NotificationResponse(
    Long id,
    Long userId,
    Long alertId,
    NotificationType type,
    String title,
    String message,
    NotificationChannel channel,
    DeliveryStatus deliveryStatus,
    boolean read,
    Instant createdAt,
    Instant readAt
) {}
