package com.rakshaverse.service;

import com.rakshaverse.dto.SafetyResourceRequest;
import com.rakshaverse.dto.SafetyResourceResponse;
import com.rakshaverse.exception.ResourceNotFoundException;
import com.rakshaverse.model.ResourceType;
import com.rakshaverse.model.SafetyResource;
import com.rakshaverse.repository.SafetyResourceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SafetyResourceService {

    private final SafetyResourceRepository resourceRepository;

    public SafetyResourceService(SafetyResourceRepository resourceRepository) {
        this.resourceRepository = resourceRepository;
    }

    public List<SafetyResourceResponse> listAll(ResourceType type) {
        List<SafetyResource> resources = type != null
                ? resourceRepository.findByType(type)
                : resourceRepository.findAll();
        return resources.stream().map(this::toResponse).toList();
    }

    public SafetyResourceResponse getById(Long id) {
        SafetyResource resource = resourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Safety resource not found"));
        return toResponse(resource);
    }

    @Transactional
    public SafetyResourceResponse create(SafetyResourceRequest request) {
        SafetyResource resource = new SafetyResource();
        applyRequest(resource, request);
        return toResponse(resourceRepository.save(resource));
    }

    @Transactional
    public SafetyResourceResponse update(Long id, SafetyResourceRequest request) {
        SafetyResource resource = resourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Safety resource not found"));
        applyRequest(resource, request);
        return toResponse(resourceRepository.save(resource));
    }

    @Transactional
    public void delete(Long id) {
        if (!resourceRepository.existsById(id)) {
            throw new ResourceNotFoundException("Safety resource not found");
        }
        resourceRepository.deleteById(id);
    }

    private void applyRequest(SafetyResource resource, SafetyResourceRequest request) {
        resource.setName(request.name().trim());
        resource.setType(request.type());
        resource.setAddress(request.address().trim());
        resource.setLatitude(request.latitude());
        resource.setLongitude(request.longitude());
        resource.setPhone(request.phone() != null ? request.phone().trim() : null);
        resource.setOpenHours(request.openHours() != null ? request.openHours().trim() : null);
    }

    private SafetyResourceResponse toResponse(SafetyResource resource) {
        return new SafetyResourceResponse(
                resource.getId(),
                resource.getName(),
                resource.getType(),
                resource.getAddress(),
                resource.getLatitude(),
                resource.getLongitude(),
                resource.getPhone(),
                resource.getOpenHours()
        );
    }
}
