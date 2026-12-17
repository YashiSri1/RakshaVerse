package com.rakshaverse.repository;

import com.rakshaverse.model.Journey;
import com.rakshaverse.model.JourneyStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface JourneyRepository extends JpaRepository<Journey, Long> {
    List<Journey> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Journey> findByUserIdAndJourneyStatus(Long userId, JourneyStatus status);
    Optional<Journey> findByIdAndUserId(Long id, Long userId);
}
