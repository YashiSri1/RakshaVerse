package com.rakshaverse.repository;

import com.rakshaverse.model.LocationShare;
import com.rakshaverse.model.SharingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface LocationShareRepository extends JpaRepository<LocationShare, Long> {
    List<LocationShare> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<LocationShare> findByUserIdAndSharingStatus(Long userId, SharingStatus status);
    Optional<LocationShare> findByIdAndUserId(Long id, Long userId);
}
