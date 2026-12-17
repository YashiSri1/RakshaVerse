package com.rakshaverse.service;

import com.rakshaverse.dto.LocationShareRequest;
import com.rakshaverse.dto.LocationShareResponse;
import com.rakshaverse.dto.LocationUpdateRequest;
import com.rakshaverse.exception.BadRequestException;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.LocationShare;
import com.rakshaverse.model.SharingStatus;
import com.rakshaverse.model.TrustedContact;
import com.rakshaverse.model.User;
import com.rakshaverse.repository.LocationShareRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class LocationShareService {

    private static final int DEFAULT_DURATION_MINUTES = 30;

    private final LocationShareRepository locationShareRepository;
    private final UserService userService;
    private final TrustedContactService trustedContactService;

    public LocationShareService(
            LocationShareRepository locationShareRepository,
            UserService userService,
            TrustedContactService trustedContactService
    ) {
        this.locationShareRepository = locationShareRepository;
        this.userService = userService;
        this.trustedContactService = trustedContactService;
    }

    @Transactional
    public LocationShareResponse startSharing(String email, LocationShareRequest request) {
        if (!request.consentGranted()) {
            throw new BadRequestException("Explicit user consent is required to start location sharing");
        }

        User user = userService.findByEmailOrThrow(email);
        TrustedContact contact = trustedContactService.findOwnedContact(request.contactId(), user.getId());

        int duration = request.durationMinutes() != null ? request.durationMinutes() : DEFAULT_DURATION_MINUTES;

        LocationShare share = new LocationShare();
        share.setUser(user);
        share.setContact(contact);
        share.setLatitude(request.latitude());
        share.setLongitude(request.longitude());
        share.setConsentGranted(true);
        share.setSharingStatus(SharingStatus.ACTIVE);
        share.setExpiresAt(Instant.now().plus(duration, ChronoUnit.MINUTES));

        return toResponse(locationShareRepository.save(share));
    }

    @Transactional
    public List<LocationShareResponse> listMyShares(String email) {
        User user = userService.findByEmailOrThrow(email);
        return locationShareRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::refreshExpirationIfNeeded)
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public LocationShareResponse updateCoordinates(String email, Long shareId, LocationUpdateRequest request) {
        User user = userService.findByEmailOrThrow(email);
        LocationShare share = locationShareRepository.findByIdAndUserId(shareId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Location share session not found"));

        refreshExpirationIfNeeded(share);
        if (share.getSharingStatus() != SharingStatus.ACTIVE) {
            throw new BadRequestException("Cannot update coordinates for an inactive or expired location share");
        }

        share.setLatitude(request.latitude());
        share.setLongitude(request.longitude());
        return toResponse(locationShareRepository.save(share));
    }

    @Transactional
    public LocationShareResponse stopSharing(String email, Long shareId) {
        User user = userService.findByEmailOrThrow(email);
        LocationShare share = locationShareRepository.findByIdAndUserId(shareId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Location share session not found"));

        share.setSharingStatus(SharingStatus.STOPPED);
        return toResponse(locationShareRepository.save(share));
    }

    private LocationShare refreshExpirationIfNeeded(LocationShare share) {
        if (share.getSharingStatus() == SharingStatus.ACTIVE && Instant.now().isAfter(share.getExpiresAt())) {
            share.setSharingStatus(SharingStatus.EXPIRED);
            locationShareRepository.save(share);
        }
        return share;
    }

    private LocationShareResponse toResponse(LocationShare share) {
        return new LocationShareResponse(
                share.getId(),
                share.getUser().getId(),
                share.getContact().getId(),
                share.getContact().getContactName(),
                share.getLatitude(),
                share.getLongitude(),
                share.getSharingStatus(),
                share.isConsentGranted(),
                share.getExpiresAt(),
                share.getCreatedAt()
        );
    }
}
