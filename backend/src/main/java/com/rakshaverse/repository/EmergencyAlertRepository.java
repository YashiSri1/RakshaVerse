package com.rakshaverse.repository;

import com.rakshaverse.model.AlertStatus;
import com.rakshaverse.model.EmergencyAlert;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EmergencyAlertRepository extends JpaRepository<EmergencyAlert, Long> {
    List<EmergencyAlert> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<EmergencyAlert> findByUserIdAndAlertStatusIn(Long userId, List<AlertStatus> statuses);
    Optional<EmergencyAlert> findByIdAndUserId(Long id, Long userId);
}
