package com.rakshaverse.service;

import com.rakshaverse.dto.CampusRequest;
import com.rakshaverse.dto.CampusResponse;
import com.rakshaverse.exception.ConflictException;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.Campus;
import com.rakshaverse.repository.CampusRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CampusService {

    private final CampusRepository campusRepository;

    public CampusService(CampusRepository campusRepository) {
        this.campusRepository = campusRepository;
    }

    public List<CampusResponse> listActive() {
        return campusRepository.findByActiveTrueOrderByNameAsc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public CampusResponse getById(Long id) {
        return toResponse(findEntityById(id));
    }

    public Campus findEntityById(Long id) {
        return campusRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Campus not found"));
    }

    @Transactional
    public CampusResponse create(CampusRequest request) {
        String normalizedCode = request.code().trim().toUpperCase();
        if (campusRepository.existsByCodeIgnoreCase(normalizedCode)) {
            throw new ConflictException("A campus with code '" + normalizedCode + "' already exists");
        }
        Campus campus = new Campus();
        applyRequest(campus, request, normalizedCode);
        return toResponse(campusRepository.save(campus));
    }

    @Transactional
    public CampusResponse update(Long id, CampusRequest request) {
        Campus campus = findEntityById(id);
        String normalizedCode = request.code().trim().toUpperCase();
        if (!campus.getCode().equalsIgnoreCase(normalizedCode)
                && campusRepository.existsByCodeIgnoreCase(normalizedCode)) {
            throw new ConflictException("A campus with code '" + normalizedCode + "' already exists");
        }
        applyRequest(campus, request, normalizedCode);
        return toResponse(campusRepository.save(campus));
    }

    private void applyRequest(Campus campus, CampusRequest request, String normalizedCode) {
        campus.setName(request.name().trim());
        campus.setCode(normalizedCode);
        campus.setCity(request.city().trim());
        campus.setAddress(request.address().trim());
        campus.setLatitude(request.latitude());
        campus.setLongitude(request.longitude());
        campus.setSecurityPhone(request.securityPhone().trim());
        campus.setWardenPhone(request.wardenPhone() != null ? request.wardenPhone().trim() : null);
        campus.setEscortHours(request.escortHours() != null ? request.escortHours().trim() : null);
    }

    private CampusResponse toResponse(Campus c) {
        return new CampusResponse(
                c.getId(),
                c.getName(),
                c.getCode(),
                c.getCity(),
                c.getAddress(),
                c.getLatitude(),
                c.getLongitude(),
                c.getSecurityPhone(),
                c.getWardenPhone(),
                c.getEscortHours(),
                c.isActive(),
                c.getCreatedAt()
        );
    }
}
