package com.rakshaverse.controller;

import com.rakshaverse.dto.ApiResponse;
import com.rakshaverse.dto.NotificationResponse;
import com.rakshaverse.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<NotificationResponse>>> listMine(Authentication authentication) {
        return ResponseEntity.ok(ApiResponse.ok("Notifications fetched", notificationService.listForUser(authentication.getName())));
    }

    @GetMapping("/unread-count")
    public ResponseEntity<ApiResponse<Map<String, Long>>> unreadCount(Authentication authentication) {
        long count = notificationService.unreadCount(authentication.getName());
        return ResponseEntity.ok(ApiResponse.ok("Unread count fetched", Map.of("unreadCount", count)));
    }

    @PatchMapping("/{id}/read")
    public ResponseEntity<ApiResponse<NotificationResponse>> markRead(
            Authentication authentication,
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Notification marked as read", notificationService.markAsRead(authentication.getName(), id)));
    }

    @PatchMapping("/read-all")
    public ResponseEntity<ApiResponse<Map<String, Integer>>> markAllRead(Authentication authentication) {
        int updated = notificationService.markAllAsRead(authentication.getName());
        return ResponseEntity.ok(ApiResponse.ok("All notifications marked as read", Map.of("updatedCount", updated)));
    }
}
