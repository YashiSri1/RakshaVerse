package com.rakshaverse.repository;

import com.rakshaverse.model.IncidentReport;
import com.rakshaverse.model.VerificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IncidentReportRepository extends JpaRepository<IncidentReport, Long> {
    List<IncidentReport> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<IncidentReport> findByVerificationStatusOrderByCreatedAtDesc(VerificationStatus status);
    List<IncidentReport> findByCategoryIgnoreCaseOrderByCreatedAtDesc(String category);
    List<IncidentReport> findAllByOrderByCreatedAtDesc();
}
