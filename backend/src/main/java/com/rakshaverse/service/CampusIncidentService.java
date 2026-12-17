package com.rakshaverse.service;

import com.rakshaverse.dto.CampusIncidentRequest;
import com.rakshaverse.dto.CampusIncidentResponse;
import com.rakshaverse.dto.CampusIncidentStatusRequest;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.*;
import com.rakshaverse.repository.CampusIncidentRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CampusIncidentService {

    private final CampusIncidentRepository campusIncidentRepository;
    private final CampusService campusService;
    private final UserService userService;

    public CampusIncidentService(
            CampusIncidentRepository campusIncidentRepository,
            CampusService campusService,
            UserService userService
    ) {
        this.campusIncidentRepository = campusIncidentRepository;
        this.campusService = campusService;
        this.userService = userService;
    }

    @Transactional
    public CampusIncidentResponse create(String email, CampusIncidentRequest request) {
        User reporter = userService.findByEmailOrThrow(email);
        Campus campus = campusService.findEntityById(request.campusId());

        CampusIncident incident = new CampusIncident();
        incident.setCampus(campus);
        incident.setReporter(reporter);
        incident.setTitle(request.title().trim());
        incident.setCategory(request.category().trim());
        incident.setZoneName(request.zoneName().trim());
        incident.setDescription(request.description().trim());
        incident.setSeverity(request.severity() != null ? request.severity() : IncidentSeverity.MEDIUM);
        incident.setStatus(CampusIncidentStatus.OPEN);

        return toResponse(campusIncidentRepository.save(incident));
    }

    @Transactional(readOnly = true)
    public List<CampusIncidentResponse> listByCampus(Long campusId, CampusIncidentStatus status) {
        List<CampusIncident> list = status != null
                ? campusIncidentRepository.findByCampusIdAndStatusOrderByCreatedAtDesc(campusId, status)
                : campusIncidentRepository.findByCampusIdOrderByCreatedAtDesc(campusId);
        return list.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<CampusIncidentResponse> listMyReports(String email) {
        User reporter = userService.findByEmailOrThrow(email);
        return campusIncidentRepository.findByReporterIdOrderByCreatedAtDesc(reporter.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public CampusIncidentResponse updateStatus(Long id, CampusIncidentStatusRequest request) {
        CampusIncident incident = campusIncidentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Campus incident not found"));
        incident.setStatus(request.status());
        if (request.resolutionNote() != null) {
            incident.setResolutionNote(request.resolutionNote().trim());
        }
        return toResponse(campusIncidentRepository.save(incident));
    }

    @Transactional
    public void delete(String email, Long id) {
        User user = userService.findByEmailOrThrow(email);
        CampusIncident incident = campusIncidentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Campus incident not found"));

        boolean isOwner = incident.getReporter().getId().equals(user.getId());
        boolean isAdmin = user.getRole() == Role.CAMPUS_ADMIN;
        if (!isOwner && !isAdmin) {
            throw new AccessDeniedException("Only the reporter or campus admin can delete this campus incident");
        }
        campusIncidentRepository.delete(incident);
    }

    private CampusIncidentResponse toResponse(CampusIncident ci) {
        return new CampusIncidentResponse(
                ci.getId(),
                ci.getCampus().getId(),
                ci.getCampus().getName(),
                ci.getReporter().getId(),
                ci.getTitle(),
                ci.getCategory(),
                ci.getZoneName(),
                ci.getDescription(),
                ci.getSeverity(),
                ci.getStatus(),
                ci.getResolutionNote(),
                ci.getCreatedAt(),
                ci.getUpdatedAt()
        );
    }
}
