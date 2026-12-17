package com.rakshaverse.service;

import com.rakshaverse.dto.*;
import com.rakshaverse.exception.BadRequestException;
import com.rakshaverse.exception.ConflictException;
import com.rakshaverse.model.PasswordResetToken;
import com.rakshaverse.model.Role;
import com.rakshaverse.model.User;
import com.rakshaverse.repository.PasswordResetTokenRepository;
import com.rakshaverse.repository.UserRepository;
import com.rakshaverse.security.CustomUserDetailsService;
import com.rakshaverse.security.JwtService;
import com.rakshaverse.security.TokenRevocationService;
import io.jsonwebtoken.JwtException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.HexFormat;
import java.util.List;
import java.util.Map;

@Service
public class AuthService {

    private static final int RESET_TOKEN_TTL_MINUTES = 15;
    private static final SecureRandom SECURE_RANDOM = new SecureRandom();

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository resetTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final JwtService jwtService;
    private final TokenRevocationService tokenRevocationService;
    private final UserService userService;
    private final PasswordResetNotificationPort resetNotifier;

    public AuthService(
            UserRepository userRepository,
            PasswordResetTokenRepository resetTokenRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            CustomUserDetailsService userDetailsService,
            JwtService jwtService,
            TokenRevocationService tokenRevocationService,
            UserService userService,
            PasswordResetNotificationPort resetNotifier
    ) {
        this.userRepository = userRepository;
        this.resetTokenRepository = resetTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
        this.tokenRevocationService = tokenRevocationService;
        this.userService = userService;
        this.resetNotifier = resetNotifier;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new ConflictException("An account with this email already exists");
        }

        User user = new User();
        user.setName(request.name().trim());
        user.setEmail(normalizedEmail);
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setPhone(request.phone().trim());
        user.setRole(Role.USER);
        user.setTokenVersion(0);

        User saved = userRepository.save(user);
        UserDetails userDetails = userDetailsService.loadUserByUsername(saved.getEmail());
        String token = jwtService.generateToken(
                userDetails,
                Map.of("role", saved.getRole().name(), "userId", saved.getId(), "tv", saved.getTokenVersion())
        );

        return new AuthResponse(token, "Bearer", jwtService.getExpirationMs(), userService.toResponse(saved));
    }

    public AuthResponse login(LoginRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizedEmail, request.password())
        );

        User user = userService.findByEmailOrThrow(normalizedEmail);
        UserDetails userDetails = userDetailsService.loadUserByUsername(normalizedEmail);
        String token = jwtService.generateToken(
                userDetails,
                Map.of("role", user.getRole().name(), "userId", user.getId(), "tv", user.getTokenVersion())
        );

        UserResponse userResponse = userService.toResponse(user);
        return new AuthResponse(token, "Bearer", jwtService.getExpirationMs(), userResponse);
    }

    @Transactional
    public void logout(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            throw new BadRequestException("Authorization Bearer token is required for logout");
        }
        String token = authorizationHeader.substring(7).trim();
        try {
            String tokenId = jwtService.extractTokenId(token);
            String email = jwtService.extractUsername(token);
            Instant expiresAt = jwtService.extractExpiration(token).toInstant();
            tokenRevocationService.revokeToken(tokenId, email, expiresAt);
        } catch (JwtException | IllegalArgumentException ex) {
            throw new BadRequestException("Invalid or expired token");
        }
    }

    @Transactional
    public void requestPasswordReset(ForgotPasswordRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        userRepository.findByEmail(normalizedEmail).ifPresent(user -> {
            List<PasswordResetToken> existing = resetTokenRepository.findByUserIdAndUsedFalse(user.getId());
            existing.forEach(t -> t.setUsed(true));
            resetTokenRepository.saveAll(existing);

            byte[] randomBytes = new byte[32];
            SECURE_RANDOM.nextBytes(randomBytes);
            String rawToken = Base64.getUrlEncoder().withoutPadding().encodeToString(randomBytes);

            PasswordResetToken resetToken = new PasswordResetToken();
            resetToken.setUser(user);
            resetToken.setTokenHash(sha256Hex(rawToken));
            resetToken.setExpiresAt(Instant.now().plus(RESET_TOKEN_TTL_MINUTES, ChronoUnit.MINUTES));
            resetToken.setUsed(false);
            resetTokenRepository.save(resetToken);

            resetNotifier.dispatchResetToken(user.getEmail(), rawToken);
        });
    }

    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        if (!request.newPassword().equals(request.confirmPassword())) {
            throw new BadRequestException("New password and confirmation do not match");
        }

        String hash = sha256Hex(request.token().trim());
        PasswordResetToken resetToken = resetTokenRepository.findByTokenHash(hash)
                .orElseThrow(() -> new BadRequestException("Invalid or expired password reset token"));

        if (resetToken.isUsed() || Instant.now().isAfter(resetToken.getExpiresAt())) {
            throw new BadRequestException("Password reset token has expired or already been used");
        }

        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(request.newPassword()));
        user.setTokenVersion(user.getTokenVersion() + 1);
        userRepository.save(user);

        resetToken.setUsed(true);
        resetTokenRepository.save(resetToken);
    }

    public static String sha256Hex(String value) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] encoded = digest.digest(value.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(encoded);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 algorithm unavailable", ex);
        }
    }
}
