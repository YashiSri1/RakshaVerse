package com.rakshaverse.service;

import com.rakshaverse.dto.JourneyRequest;
import com.rakshaverse.dto.JourneyResponse;
import com.rakshaverse.dto.JourneyStatusUpdateRequest;
import com.rakshaverse.exception.BadRequestException;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.Journey;
import com.rakshaverse.model.JourneyStatus;
import com.rakshaverse.model.User;
import com.rakshaverse.repository.JourneyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class JourneyService {

    private final JourneyRepository journeyRepository;
    private final UserService userService;

    public JourneyService(JourneyRepository journeyRepository, UserService userService) {
        this.journeyRepository = journeyRepository;
        this.userService = userService;
    }

    @Transactional
    public JourneyResponse create(String email, JourneyRequest request) {
        User user = userService.findByEmailOrThrow(email);

        Journey journey = new Journey();
        journey.setUser(user);
        journey.setOriginName(request.originName().trim());
        journey.setOriginLat(request.originLat());
        journey.setOriginLng(request.originLng());
        journey.setDestinationName(request.destinationName().trim());
        journey.setDestinationLat(request.destinationLat());
        journey.setDestinationLng(request.destinationLng());
        journey.setSelectedRouteLabel(
                request.selectedRouteLabel() != null ? request.selectedRouteLabel().trim() : null
        );

        Instant now = Instant.now();
        int minutes = request.estimatedMinutes() != null ? request.estimatedMinutes() : 30;
        journey.setExpectedArrivalAt(now.plus(minutes, ChronoUnit.MINUTES));

        if (request.startImmediately()) {
            journey.setJourneyStatus(JourneyStatus.ACTIVE);
            journey.setStartedAt(now);
        } else {
            journey.setJourneyStatus(JourneyStatus.PLANNED);
        }

        return toResponse(journeyRepository.save(journey));
    }

    @Transactional(readOnly = true)
    public List<JourneyResponse> listForUser(String email) {
        User user = userService.findByEmailOrThrow(email);
        return journeyRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public JourneyResponse getById(String email, Long journeyId) {
        User user = userService.findByEmailOrThrow(email);
        Journey journey = journeyRepository.findByIdAndUserId(journeyId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Journey not found"));
        return toResponse(journey);
    }

    @Transactional
    public JourneyResponse updateStatus(String email, Long journeyId, JourneyStatusUpdateRequest request) {
        User user = userService.findByEmailOrThrow(email);
        Journey journey = journeyRepository.findByIdAndUserId(journeyId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Journey not found"));

        JourneyStatus next = request.journeyStatus();
        if (journey.getJourneyStatus() == JourneyStatus.COMPLETED || journey.getJourneyStatus() == JourneyStatus.CANCELLED) {
            throw new BadRequestException("Closed journeys cannot change status");
        }

        Instant now = Instant.now();
        if (next == JourneyStatus.ACTIVE && journey.getStartedAt() == null) {
            journey.setStartedAt(now);
        }
        if (next == JourneyStatus.COMPLETED) {
            journey.setCompletedAt(now);
        }
        journey.setJourneyStatus(next);

        return toResponse(journeyRepository.save(journey));
    }

    @Transactional
    public void delete(String email, Long journeyId) {
        User user = userService.findByEmailOrThrow(email);
        Journey journey = journeyRepository.findByIdAndUserId(journeyId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Journey not found"));
        if (journey.getJourneyStatus() == JourneyStatus.ACTIVE) {
            throw new BadRequestException("Complete or cancel an active journey before deleting it");
        }
        journeyRepository.delete(journey);
    }

    private JourneyResponse toResponse(Journey j) {
        return new JourneyResponse(
                j.getId(),
                j.getUser().getId(),
                j.getOriginName(),
                j.getOriginLat(),
                j.getOriginLng(),
                j.getDestinationName(),
                j.getDestinationLat(),
                j.getDestinationLng(),
                j.getSelectedRouteLabel(),
                j.getJourneyStatus(),
                j.getExpectedArrivalAt(),
                j.getStartedAt(),
                j.getCompletedAt(),
                j.getCreatedAt()
        );
    }
}
