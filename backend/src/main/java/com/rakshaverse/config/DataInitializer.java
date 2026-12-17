package com.rakshaverse.config;

import com.rakshaverse.model.Campus;
import com.rakshaverse.model.ResourceType;
import com.rakshaverse.model.SafetyResource;
import com.rakshaverse.repository.CampusRepository;
import com.rakshaverse.repository.SafetyResourceRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedDefaultSafetyData(
            SafetyResourceRepository resourceRepository,
            CampusRepository campusRepository
    ) {
        return args -> {
            Campus defaultCampus = campusRepository.findByCodeIgnoreCase("NORTHBRIDGE")
                    .orElseGet(() -> {
                        Campus c = new Campus();
                        c.setName("Northbridge Institute of Technology");
                        c.setCode("NORTHBRIDGE");
                        c.setCity("New Delhi");
                        c.setAddress("12 Academic Avenue, Northbridge Sector");
                        c.setLatitude(28.6168);
                        c.setLongitude(77.2122);
                        c.setSecurityPhone("+91 11 2659 7100");
                        c.setWardenPhone("+91 98333 66778");
                        c.setEscortHours("08:30 PM - 01:00 AM");
                        c.setActive(true);
                        return campusRepository.save(c);
                    });

            if (resourceRepository.count() > 0) {
                return;
            }

            SafetyResource r1 = new SafetyResource();
            r1.setName("Central Women Help Desk & Police Post");
            r1.setType(ResourceType.POLICE_STATION);
            r1.setAddress("Block A, Central Transit Plaza");
            r1.setLatitude(28.6289);
            r1.setLongitude(77.2155);
            r1.setPhone("1091 / 112");
            r1.setOpenHours("24/7 Open");

            SafetyResource r2 = new SafetyResource();
            r2.setName("City Care Emergency Hospital");
            r2.setType(ResourceType.HOSPITAL);
            r2.setAddress("14 Ring Avenue, Medical Sector");
            r2.setLatitude(28.6215);
            r2.setLongitude(77.2248);
            r2.setPhone("+91 11 2659 7204");
            r2.setOpenHours("24/7 Emergency");

            SafetyResource r3 = new SafetyResource();
            r3.setCampus(defaultCampus);
            r3.setName("Northbridge Campus Security Gate");
            r3.setType(ResourceType.CAMPUS_SECURITY);
            r3.setAddress("Northbridge Institute Main Gate");
            r3.setLatitude(28.6168);
            r3.setLongitude(77.2122);
            r3.setPhone("+91 11 2659 7100");
            r3.setOpenHours("24/7 Guarded");

            resourceRepository.saveAll(List.of(r1, r2, r3));
        };
    }
}
