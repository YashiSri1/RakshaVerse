package com.rakshaverse;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.rakshaverse.model.User;
import com.rakshaverse.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class RakshaVerseApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @Test
    void healthAndSeededResourcesArePubliclyAccessible() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("UP"));

        mockMvc.perform(get("/api/resources"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").isArray())
                .andExpect(jsonPath("$.data.length()").value(3));

        mockMvc.perform(get("/api/resources/99999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    void authValidationHashingAndProtectedFlowWorkEndToEnd() throws Exception {
        // 1. Validation check on bad registration payload
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"A","email":"invalid-email","password":"123","phone":"bad"}
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.validationErrors.email").exists())
                .andExpect(jsonPath("$.validationErrors.password").exists());

        // 2. Register valid user
        MvcResult regResult = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Ananya Sharma","email":"ananya@example.edu","password":"StrongPass123","phone":"+91 98765 43210"}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.token").isNotEmpty())
                .andExpect(jsonPath("$.data.user.email").value("ananya@example.edu"))
                .andExpect(jsonPath("$.data.user.password").doesNotExist())
                .andReturn();

        // Verify password stored in DB is BCrypt hashed, never plaintext
        User savedUser = userRepository.findByEmail("ananya@example.edu").orElseThrow();
        assertThat(savedUser.getPassword()).isNotEqualTo("StrongPass123");
        assertThat(savedUser.getPassword()).startsWith("$2");

        // 3. Duplicate email returns 409 Conflict
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Ananya Two","email":"ananya@example.edu","password":"StrongPass123","phone":"+91 98765 43210"}
                                """))
                .andExpect(status().isConflict());

        // 4. Login with valid credentials
        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"ananya@example.edu","password":"StrongPass123"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.token").isNotEmpty())
                .andReturn();

        JsonNode loginJson = objectMapper.readTree(loginResult.getResponse().getContentAsString());
        String token = loginJson.path("data").path("token").asText();
        assertThat(token).isNotBlank();

        // 5. Unauthenticated access to protected route returns 401
        mockMvc.perform(get("/api/contacts"))
                .andExpect(status().isUnauthorized());

        // 6. Standard USER cannot create admin SafetyResource -> 403 Forbidden
        mockMvc.perform(post("/api/resources")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Test Post","type":"POLICE_STATION","address":"Sector 1","latitude":28.6,"longitude":77.2}
                                """))
                .andExpect(status().isForbidden());

        // 7. Profile GET & PUT
        mockMvc.perform(get("/api/users/me").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.name").value("Ananya Sharma"));

        mockMvc.perform(put("/api/users/me")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Ananya S.","phone":"+91 98111 00000"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.name").value("Ananya S."));

        // 8. TrustedContact CRUD
        MvcResult contactRes = mockMvc.perform(post("/api/contacts")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"contactName":"Meera Sharma","phone":"+91 98111 22334","relationship":"Mother","priorityOrder":1}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.contactName").value("Meera Sharma"))
                .andReturn();

        long contactId = objectMapper.readTree(contactRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        mockMvc.perform(get("/api/contacts").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(1));

        // 9. LocationShare requires explicit consent
        mockMvc.perform(post("/api/location-shares")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"contactId":%d,"latitude":28.6139,"longitude":77.209,"consentGranted":false,"durationMinutes":30}
                                """.formatted(contactId)))
                .andExpect(status().isBadRequest());

        MvcResult shareRes = mockMvc.perform(post("/api/location-shares")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"contactId":%d,"latitude":28.6139,"longitude":77.209,"consentGranted":true,"durationMinutes":30}
                                """.formatted(contactId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.sharingStatus").value("ACTIVE"))
                .andReturn();

        long shareId = objectMapper.readTree(shareRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        mockMvc.perform(patch("/api/location-shares/" + shareId + "/coordinates")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"latitude":28.6200,"longitude":77.2150}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.latitude").value(28.62));

        mockMvc.perform(patch("/api/location-shares/" + shareId + "/stop")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.sharingStatus").value("STOPPED"));

        // 10. EmergencyAlert (Deterministic SOS)
        MvcResult alertRes = mockMvc.perform(post("/api/alerts")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"latitude":28.6139,"longitude":77.209,"discreet":true,"note":"Walking near west gate"}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.alertStatus").value("ACTIVE"))
                .andReturn();

        long alertId = objectMapper.readTree(alertRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        mockMvc.perform(patch("/api/alerts/" + alertId + "/status")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"alertStatus":"RESOLVED","acknowledgedBy":"Meera Sharma"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.alertStatus").value("RESOLVED"));

        // Reopening resolved alert should fail with 400
        mockMvc.perform(patch("/api/alerts/" + alertId + "/status")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"alertStatus":"ACTIVE"}
                                """))
                .andExpect(status().isBadRequest());

        // 11. IncidentReport anonymization on public endpoint
        mockMvc.perform(post("/api/incidents")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"category":"Poor Street Lighting","description":"Two streetlamps out near north gate walkway","latitude":28.6275,"longitude":77.2135,"anonymous":true}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.verificationStatus").value("PENDING"));

        mockMvc.perform(get("/api/incidents/public"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].reporterUserId").isEmpty());

        // 12. Notifications generated from SOS alerts
        mockMvc.perform(get("/api/notifications")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(2));

        mockMvc.perform(get("/api/notifications/unread-count")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.unreadCount").value(2));

        mockMvc.perform(patch("/api/notifications/read-all")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.updatedCount").value(2));

        // 13. Journey CRUD lifecycle
        MvcResult journeyRes = mockMvc.perform(post("/api/journeys")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"originName":"Metro Gate","originLat":28.6342,"originLng":77.2195,"destinationName":"Campus Hostel","destinationLat":28.6165,"destinationLng":77.2118,"selectedRouteLabel":"Corridor A","estimatedMinutes":20,"startImmediately":true}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.journeyStatus").value("ACTIVE"))
                .andReturn();

        long journeyId = objectMapper.readTree(journeyRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        mockMvc.perform(patch("/api/journeys/" + journeyId + "/status")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"journeyStatus":"COMPLETED"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.journeyStatus").value("COMPLETED"));

        mockMvc.perform(delete("/api/journeys/" + journeyId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk());

        // 14. Campus & CampusIncident CRUD
        MvcResult campusesRes = mockMvc.perform(get("/api/campuses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].id").isNumber())
                .andReturn();

        long campusId = objectMapper.readTree(campusesRes.getResponse().getContentAsString())
                .path("data").get(0).path("id").asLong();

        mockMvc.perform(post("/api/campuses")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Test Campus","code":"TST","city":"Delhi","address":"1 Test Rd","latitude":28.6,"longitude":77.2,"securityPhone":"100"}
                                """))
                .andExpect(status().isForbidden());

        MvcResult campusIncRes = mockMvc.perform(post("/api/campus-incidents")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"campusId":%d,"title":"Streetlamp flickering near library","category":"Lighting","zoneName":"Library Rear","description":"Two lamps flickering intermittently since 7 PM.","severity":"MEDIUM"}
                                """.formatted(campusId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.status").value("OPEN"))
                .andReturn();

        long campusIncId = objectMapper.readTree(campusIncRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        mockMvc.perform(get("/api/campus-incidents/campus/" + campusId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(1));

        mockMvc.perform(delete("/api/campus-incidents/" + campusIncId)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk());
    }
}
