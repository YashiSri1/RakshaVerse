package com.rakshaverse;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.rakshaverse.model.PasswordResetToken;
import com.rakshaverse.model.Role;
import com.rakshaverse.model.User;
import com.rakshaverse.repository.PasswordResetTokenRepository;
import com.rakshaverse.repository.UserRepository;
import com.rakshaverse.service.AuthService;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.security.Key;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthSecurityIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordResetTokenRepository resetTokenRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${app.jwt.secret}")
    private String jwtSecret;

    @Test
    void invalidPasswordExpiredTokenLogoutAndPasswordChangeInvalidation() throws Exception {
        // 1. Register User A
        MvcResult regRes = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Meera Nair","email":"meera.sec@example.edu","password":"InitialPass123","phone":"+91 98000 11111"}
                                """))
                .andExpect(status().isCreated())
                .andReturn();

        String initialToken = objectMapper.readTree(regRes.getResponse().getContentAsString())
                .path("data").path("token").asText();

        // 2. Login with wrong password -> 401
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"meera.sec@example.edu","password":"WrongPassword99"}
                                """))
                .andExpect(status().isUnauthorized());

        // 3. Expired JWT -> 401
        Key key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(jwtSecret));
        String expiredJwt = Jwts.builder()
                .setId(UUID.randomUUID().toString())
                .setSubject("meera.sec@example.edu")
                .claim("tv", 0)
                .setIssuedAt(new Date(System.currentTimeMillis() - 120_000))
                .setExpiration(new Date(System.currentTimeMillis() - 60_000))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();

        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + expiredJwt))
                .andExpect(status().isUnauthorized());

        // 4. Logout revokes token -> 401 afterwards
        mockMvc.perform(post("/api/auth/logout")
                        .header("Authorization", "Bearer " + initialToken))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + initialToken))
                .andExpect(status().isUnauthorized());

        // 5. Login again for fresh token
        MvcResult loginRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"meera.sec@example.edu","password":"InitialPass123"}
                                """))
                .andExpect(status().isOk())
                .andReturn();
        String sessionToken = objectMapper.readTree(loginRes.getResponse().getContentAsString())
                .path("data").path("token").asText();

        // 6. Wrong current password on change-password -> 400
        mockMvc.perform(put("/api/users/me/password")
                        .header("Authorization", "Bearer " + sessionToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"currentPassword":"NotMyPassword","newPassword":"UpdatedPass456","confirmPassword":"UpdatedPass456"}
                                """))
                .andExpect(status().isBadRequest());

        // 7. Valid change-password returns new token and invalidates prior sessionToken
        MvcResult changeRes = mockMvc.perform(put("/api/users/me/password")
                        .header("Authorization", "Bearer " + sessionToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"currentPassword":"InitialPass123","newPassword":"UpdatedPass456","confirmPassword":"UpdatedPass456"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.token").isNotEmpty())
                .andReturn();

        String rotatedToken = objectMapper.readTree(changeRes.getResponse().getContentAsString())
                .path("data").path("token").asText();

        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + sessionToken))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + rotatedToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.email").value("meera.sec@example.edu"));

        // 8. Forgot password & secure token reset flow
        mockMvc.perform(post("/api/auth/forgot-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"meera.sec@example.edu"}
                                """))
                .andExpect(status().isOk());

        User meera = userRepository.findByEmail("meera.sec@example.edu").orElseThrow();
        assertThat(resetTokenRepository.findByUserIdAndUsedFalse(meera.getId())).hasSize(1);

        // Simulate issuing a known reset token stored hashed (same hashing helper used by AuthService)
        String rawResetToken = "test-secure-reset-token-abc123";
        PasswordResetToken resetEntity = new PasswordResetToken();
        resetEntity.setUser(meera);
        resetEntity.setTokenHash(AuthService.sha256Hex(rawResetToken));
        resetEntity.setExpiresAt(Instant.now().plus(10, ChronoUnit.MINUTES));
        resetEntity.setUsed(false);
        resetTokenRepository.save(resetEntity);

        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"token":"%s","newPassword":"ResetFinal789","confirmPassword":"ResetFinal789"}
                                """.formatted(rawResetToken)))
                .andExpect(status().isOk());

        // Reusing reset token fails with 400
        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"token":"%s","newPassword":"AnotherPass999","confirmPassword":"AnotherPass999"}
                                """.formatted(rawResetToken)))
                .andExpect(status().isBadRequest());

        // Old password fails 401; new password succeeds 200
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"meera.sec@example.edu","password":"UpdatedPass456"}
                                """))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"meera.sec@example.edu","password":"ResetFinal789"}
                                """))
                .andExpect(status().isOk());
    }

    @Test
    void usersCannotAccessOtherUsersDataAndSystemAdminRoleWorks() throws Exception {
        // Register User 1 and User 2
        MvcResult u1Reg = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"User One","email":"u1.iso@example.edu","password":"Password123","phone":"+91 98111 11111"}
                                """))
                .andExpect(status().isCreated())
                .andReturn();
        String u1Token = objectMapper.readTree(u1Reg.getResponse().getContentAsString())
                .path("data").path("token").asText();

        MvcResult u2Reg = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"User Two","email":"u2.iso@example.edu","password":"Password123","phone":"+91 98222 22222"}
                                """))
                .andExpect(status().isCreated())
                .andReturn();
        String u2Token = objectMapper.readTree(u2Reg.getResponse().getContentAsString())
                .path("data").path("token").asText();

        // User 1 creates a trusted contact
        MvcResult cRes = mockMvc.perform(post("/api/contacts")
                        .header("Authorization", "Bearer " + u1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"contactName":"Private Mom","phone":"+91 98333 33333","relationship":"Mother","priorityOrder":1}
                                """))
                .andExpect(status().isCreated())
                .andReturn();
        long u1ContactId = objectMapper.readTree(cRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        // User 2 cannot delete User 1's contact
        mockMvc.perform(delete("/api/contacts/" + u1ContactId)
                        .header("Authorization", "Bearer " + u2Token))
                .andExpect(status().isNotFound());

        // SYSTEM_ADMIN user can create a campus
        User sysAdmin = new User();
        sysAdmin.setName("System Admin");
        sysAdmin.setEmail("sysadmin@example.edu");
        sysAdmin.setPassword(passwordEncoder.encode("AdminPass123"));
        sysAdmin.setPhone("+91 98999 99999");
        sysAdmin.setRole(Role.SYSTEM_ADMIN);
        sysAdmin.setTokenVersion(0);
        userRepository.save(sysAdmin);

        MvcResult adminLogin = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"sysadmin@example.edu","password":"AdminPass123"}
                                """))
                .andExpect(status().isOk())
                .andReturn();
        JsonNode adminJson = objectMapper.readTree(adminLogin.getResponse().getContentAsString());
        String adminToken = adminJson.path("data").path("token").asText();

        mockMvc.perform(post("/api/campuses")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name":"Metro Tech Campus","code":"MTC","city":"Bengaluru","address":"MG Road","latitude":12.97,"longitude":77.59,"securityPhone":"+91 80 2222 1100"}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.code").value("MTC"));
    }
}
