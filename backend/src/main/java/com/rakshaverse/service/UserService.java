package com.rakshaverse.service;

import com.rakshaverse.dto.AuthResponse;
import com.rakshaverse.dto.ChangePasswordRequest;
import com.rakshaverse.dto.UpdateProfileRequest;
import com.rakshaverse.dto.UserResponse;
import com.rakshaverse.exception.BadRequestException;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.User;
import com.rakshaverse.repository.UserRepository;
import com.rakshaverse.security.CustomUserDetailsService;
import com.rakshaverse.security.JwtService;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final CustomUserDetailsService userDetailsService;
    private final JwtService jwtService;

    public UserService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            CustomUserDetailsService userDetailsService,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
    }

    public User findByEmailOrThrow(String email) {
        return userRepository.findByEmail(email.trim().toLowerCase())
                .orElseThrow(() -> new ResourceNotFoundException("User account not found"));
    }

    public UserResponse getProfile(String email) {
        return toResponse(findByEmailOrThrow(email));
    }

    @Transactional
    public UserResponse updateProfile(String email, UpdateProfileRequest request) {
        User user = findByEmailOrThrow(email);
        user.setName(request.name().trim());
        user.setPhone(request.phone().trim());
        user.setCampusName(request.campusName() != null ? request.campusName().trim() : null);
        user.setHostelBlock(request.hostelBlock() != null ? request.hostelBlock().trim() : null);
        user.setEmergencyNote(request.emergencyNote() != null ? request.emergencyNote().trim() : null);
        User saved = userRepository.save(user);
        return toResponse(saved);
    }

    @Transactional
    public AuthResponse changePassword(String email, ChangePasswordRequest request) {
        User user = findByEmailOrThrow(email);

        if (!passwordEncoder.matches(request.currentPassword(), user.getPassword())) {
            throw new BadRequestException("Current password is incorrect");
        }
        if (!request.newPassword().equals(request.confirmPassword())) {
            throw new BadRequestException("New password and confirmation do not match");
        }
        if (passwordEncoder.matches(request.newPassword(), user.getPassword())) {
            throw new BadRequestException("New password must be different from your current password");
        }

        user.setPassword(passwordEncoder.encode(request.newPassword()));
        user.setTokenVersion(user.getTokenVersion() + 1);
        User saved = userRepository.save(user);

        UserDetails userDetails = userDetailsService.loadUserByUsername(saved.getEmail());
        String newToken = jwtService.generateToken(
                userDetails,
                Map.of("role", saved.getRole().name(), "userId", saved.getId(), "tv", saved.getTokenVersion())
        );

        return new AuthResponse(newToken, "Bearer", jwtService.getExpirationMs(), toResponse(saved));
    }

    public UserResponse toResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.getCampusName(),
                user.getHostelBlock(),
                user.getEmergencyNote(),
                user.getCreatedAt()
        );
    }
}
