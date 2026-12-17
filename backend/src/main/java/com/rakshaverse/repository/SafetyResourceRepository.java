package com.rakshaverse.repository;

import com.rakshaverse.model.ResourceType;
import com.rakshaverse.model.SafetyResource;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SafetyResourceRepository extends JpaRepository<SafetyResource, Long> {
    List<SafetyResource> findByType(ResourceType type);
}
