package com.rakshaverse.repository;

import com.rakshaverse.model.TrustedContact;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TrustedContactRepository extends JpaRepository<TrustedContact, Long> {
    List<TrustedContact> findByUserIdOrderByPriorityOrderAscCreatedAtAsc(Long userId);
    Optional<TrustedContact> findByIdAndUserId(Long id, Long userId);
}
