package com.rakshaverse.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component
public class LoggingPasswordResetNotifier implements PasswordResetNotificationPort {

    private static final Logger log = LoggerFactory.getLogger(LoggingPasswordResetNotifier.class);

    @Override
    public void dispatchResetToken(String email, String rawToken) {
        // Intentionally avoids logging raw reset tokens to prevent credential leakage in logs.
        log.info("Password reset token generated for account email={}", email);
    }
}
