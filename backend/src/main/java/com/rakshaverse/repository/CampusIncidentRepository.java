package com.rakshaverse.repository;

import com.rakshaverse.model.CampusIncident;
import com.rakshaverse.model.CampusIncidentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CampusIncidentRepository extends JpaRepository<CampusIncident, Long> {
    List<CampusIncident> findByCampusIdOrderByCreatedAtDesc(Long campusId);
    List<CampusIncident> findByCampusIdAndStatusOrderByCreatedAtDesc(Long campusId, CampusIncidentStatus status);
    List<CampusIncident> findByReporterIdOrderByCreatedAtDesc(Long reporterId);
    Optional<CampusIncident> findByIdAndReporterId(Long id, Long reporterId);
}
