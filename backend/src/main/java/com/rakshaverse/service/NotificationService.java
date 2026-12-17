package com.rakshaverse.service;

import com.rakshaverse.dto.NotificationResponse;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.*;
import com.rakshaverse.repository.NotificationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserService userService;

    public NotificationService(NotificationRepository notificationRepository, UserService userService) {
        this.notificationRepository = notificationRepository;
        this.userService = userService;
    }

    @Transactional
    public void createForUser(
            User user,
            EmergencyAlert alert,
            NotificationType type,
            String title,
            String message
    ) {
        Notification notification = new Notification();
        notification.setUser(user);
        notification.setEmergencyAlert(alert);
        notification.setType(type);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setChannel(NotificationChannel.IN_APP);
        notification.setDeliveryStatus(DeliveryStatus.DELIVERED);
        notification.setReadFlag(false);
        notificationRepository.save(notification);
    }

    @Transactional(readOnly = true)
    public List<NotificationResponse> listForUser(String email) {
        User user = userService.findByEmailOrThrow(email);
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public long unreadCount(String email) {
        User user = userService.findByEmailOrThrow(email);
        return notificationRepository.countByUserIdAndReadFlagFalse(user.getId());
    }

    @Transactional
    public NotificationResponse markAsRead(String email, Long notificationId) {
        User user = userService.findByEmailOrThrow(email);
        Notification n = notificationRepository.findByIdAndUserId(notificationId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found"));
        if (!n.isReadFlag()) {
            n.setReadFlag(true);
            n.setReadAt(Instant.now());
            notificationRepository.save(n);
        }
        return toResponse(n);
    }

    @Transactional
    public int markAllAsRead(String email) {
        User user = userService.findByEmailOrThrow(email);
        List<Notification> unread = notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .filter(n -> !n.isReadFlag())
                .toList();
        Instant now = Instant.now();
        unread.forEach(n -> {
            n.setReadFlag(true);
            n.setReadAt(now);
        });
        notificationRepository.saveAll(unread);
        return unread.size();
    }

    private NotificationResponse toResponse(Notification n) {
        return new NotificationResponse(
                n.getId(),
                n.getUser().getId(),
                n.getEmergencyAlert() != null ? n.getEmergencyAlert().getId() : null,
                n.getType(),
                n.getTitle(),
                n.getMessage(),
                n.getChannel(),
                n.getDeliveryStatus(),
                n.isReadFlag(),
                n.getCreatedAt(),
                n.getReadAt()
        );
    }
}
