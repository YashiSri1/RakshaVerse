package com.rakshaverse.service;

import com.rakshaverse.dto.IncidentReportRequest;
import com.rakshaverse.dto.IncidentReportResponse;
import com.rakshaverse.dto.IncidentStatusUpdateRequest;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.IncidentReport;
import com.rakshaverse.model.User;
import com.rakshaverse.model.VerificationStatus;
import com.rakshaverse.repository.IncidentReportRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class IncidentReportService {

    private final IncidentReportRepository incidentRepository;
    private final UserService userService;

    public IncidentReportService(IncidentReportRepository incidentRepository, UserService userService) {
        this.incidentRepository = incidentRepository;
        this.userService = userService;
    }

    @Transactional
    public IncidentReportResponse createReport(String email, IncidentReportRequest request) {
        User user = userService.findByEmailOrThrow(email);

        IncidentReport report = new IncidentReport();
        report.setUser(user);
        report.setCategory(request.category().trim());
        report.setDescription(request.description().trim());
        report.setLatitude(request.latitude());
        report.setLongitude(request.longitude());
        report.setAnonymous(request.anonymous());
        report.setVerificationStatus(VerificationStatus.PENDING);

        return toResponse(incidentRepository.save(report), false);
    }

    @Transactional(readOnly = true)
    public List<IncidentReportResponse> listMyReports(String email) {
        User user = userService.findByEmailOrThrow(email);
        return incidentRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(r -> toResponse(r, false))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<IncidentReportResponse> listPublicAnonymized(String category) {
        List<IncidentReport> reports = (category != null && !category.isBlank())
                ? incidentRepository.findByCategoryIgnoreCaseOrderByCreatedAtDesc(category.trim())
                : incidentRepository.findAllByOrderByCreatedAtDesc();

        return reports.stream()
                .filter(r -> r.getVerificationStatus() != VerificationStatus.REJECTED)
                .map(r -> toResponse(r, true))
                .toList();
    }

    @Transactional
    public IncidentReportResponse updateVerificationStatus(Long reportId, IncidentStatusUpdateRequest request) {
        IncidentReport report = incidentRepository.findById(reportId)
                .orElseThrow(() -> new ResourceNotFoundException("Incident report not found"));
        report.setVerificationStatus(request.verificationStatus());
        return toResponse(incidentRepository.save(report), false);
    }

    private IncidentReportResponse toResponse(IncidentReport report, boolean hideReporterIfAnonymous) {
        Long reporterId = (hideReporterIfAnonymous && report.isAnonymous()) ? null : report.getUser().getId();
        return new IncidentReportResponse(
                report.getId(),
                reporterId,
                report.getCategory(),
                report.getDescription(),
                report.getLatitude(),
                report.getLongitude(),
                report.getVerificationStatus(),
                report.isAnonymous(),
                report.getCreatedAt()
        );
    }
}
