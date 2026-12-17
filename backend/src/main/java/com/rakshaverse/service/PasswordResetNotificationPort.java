package com.rakshaverse.service;

/**
 * Abstraction for delivering password reset tokens (e.g., SMTP email service in production).
 */
public interface PasswordResetNotificationPort {
    void dispatchResetToken(String email, String rawToken);
}
