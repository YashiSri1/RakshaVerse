package com.rakshaverse.repository;

import com.rakshaverse.model.Campus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CampusRepository extends JpaRepository<Campus, Long> {
    Optional<Campus> findByCodeIgnoreCase(String code);
    boolean existsByCodeIgnoreCase(String code);
    List<Campus> findByActiveTrueOrderByNameAsc();
}
