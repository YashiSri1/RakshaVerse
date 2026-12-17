package com.rakshaverse.service;

import com.rakshaverse.dto.EmergencyAlertRequest;
import com.rakshaverse.dto.EmergencyAlertResponse;
import com.rakshaverse.dto.EmergencyAlertStatusRequest;
import com.rakshaverse.exception.BadRequestException;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.AlertStatus;
import com.rakshaverse.model.EmergencyAlert;
import com.rakshaverse.model.NotificationType;
import com.rakshaverse.model.User;
import com.rakshaverse.repository.EmergencyAlertRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Handles SilentShield emergency alerts.
 * All critical SOS activation and status transitions are strictly deterministic (zero AI dependency).
 */
@Service
public class EmergencyAlertService {

    private final EmergencyAlertRepository alertRepository;
    private final UserService userService;
    private final NotificationService notificationService;

    public EmergencyAlertService(
            EmergencyAlertRepository alertRepository,
            UserService userService,
            NotificationService notificationService
    ) {
        this.alertRepository = alertRepository;
        this.userService = userService;
        this.notificationService = notificationService;
    }

    @Transactional
    public EmergencyAlertResponse triggerAlert(String email, EmergencyAlertRequest request) {
        User user = userService.findByEmailOrThrow(email);

        EmergencyAlert alert = new EmergencyAlert();
        alert.setUser(user);
        alert.setLatitude(request.latitude());
        alert.setLongitude(request.longitude());
        alert.setDiscreet(request.discreet());
        alert.setNote(request.note() != null ? request.note().trim() : null);
        alert.setAlertStatus(AlertStatus.ACTIVE);

        EmergencyAlert saved = alertRepository.save(alert);
        notificationService.createForUser(
                user,
                saved,
                NotificationType.SOS_ALERT,
                saved.isDiscreet() ? "SilentShield Discreet SOS Active" : "SilentShield SOS Activated",
                "Emergency alert #" + saved.getId() + " recorded and ready for trusted contacts."
        );
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<EmergencyAlertResponse> listMyAlerts(String email) {
        User user = userService.findByEmailOrThrow(email);
        return alertRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public EmergencyAlertResponse updateStatus(String email, Long alertId, EmergencyAlertStatusRequest request) {
        User user = userService.findByEmailOrThrow(email);
        EmergencyAlert alert = alertRepository.findByIdAndUserId(alertId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Emergency alert not found"));

        if (alert.getAlertStatus() == AlertStatus.RESOLVED && request.alertStatus() != AlertStatus.RESOLVED) {
            throw new BadRequestException("Resolved alerts cannot be reopened; trigger a new SOS alert instead");
        }

        alert.setAlertStatus(request.alertStatus());
        if (request.acknowledgedBy() != null && !request.acknowledgedBy().isBlank()) {
            alert.setAcknowledgedBy(request.acknowledgedBy().trim());
        }
        EmergencyAlert saved = alertRepository.save(alert);

        NotificationType notifType = switch (saved.getAlertStatus()) {
            case ACKNOWLEDGED -> NotificationType.SOS_ACKNOWLEDGED;
            case ESCALATED -> NotificationType.SOS_ESCALATED;
            case RESOLVED, ACTIVE -> NotificationType.SOS_ALERT;
        };
        notificationService.createForUser(
                user,
                saved,
                notifType,
                "SOS Status: " + saved.getAlertStatus().name(),
                "Alert #" + saved.getId() + " updated to " + saved.getAlertStatus().name() + "."
        );
        return toResponse(saved);
    }

    private EmergencyAlertResponse toResponse(EmergencyAlert alert) {
        return new EmergencyAlertResponse(
                alert.getId(),
                alert.getUser().getId(),
                alert.getLatitude(),
                alert.getLongitude(),
                alert.getAlertStatus(),
                alert.isDiscreet(),
                alert.getNote(),
                alert.getAcknowledgedBy(),
                alert.getCreatedAt(),
                alert.getUpdatedAt()
        );
    }
}
