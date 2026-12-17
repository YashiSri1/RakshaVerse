# RakshaVerse — AI-Powered Women's Safety Ecosystem

> *"Your Freedom. Your Safety. Your Power."*

## Project Structure

- `frontend/` — React.js + Vite + Tailwind CSS + Framer Motion + React Router + Leaflet UI (Phase 1)
- `backend/` — Java 21 + Spring Boot 3.3.4 + Spring Data JPA + MySQL + Spring Security + JWT (Phase 2)
- `docs/` — [Database ER Diagram & Relationships](docs/database-er-diagram.md)

---

## Phase 1: Frontend UI

```bash
cd frontend
npm install
npm run dev
```

---

## Phase 2: Backend Architecture (`backend/`)

### Layered Packages (`com.rakshaverse`)
- `model/` — 10 JPA entities: `User`, `TrustedContact`, `EmergencyAlert`, `LocationShare`, `Journey`, `IncidentReport`, `SafetyResource`, `Notification`, `Campus`, `CampusIncident`
- `repository/` — 10 Spring Data JPA repositories
- `dto/` — Validated request/response DTOs (no entity or password exposure)
- `service/` — Transactional business logic, BCrypt hashing, deterministic SOS alerts, consent-gated location sharing
- `controller/` — REST endpoints (`AuthController`, `UserController`, `TrustedContactController`, `EmergencyAlertController`, `LocationShareController`, `JourneyController`, `IncidentReportController`, `SafetyResourceController`, `NotificationController`, `CampusController`, `CampusIncidentController`, `HealthController`)
- `security/` — `SecurityConfig`, `JwtService`, `JwtAuthenticationFilter`, `CustomUserDetailsService`
- `config/` — `CorsConfig`, `DataInitializer`
- `exception/` — `GlobalExceptionHandler`, structured `ErrorResponse`, custom HTTP exceptions

### Environment Variables
Copy `backend/.env.example` values into your environment before running against MySQL:
- `DB_URL` (`jdbc:mysql://localhost:3306/rakshaverse_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`)
- `DB_USERNAME`
- `DB_PASSWORD`
- `JWT_SECRET` (Base64-encoded 256-bit+ secret)
- `JWT_EXPIRATION_MS` (default `86400000`)
- `CORS_ALLOWED_ORIGINS` (default `http://localhost:5173`)

### Run Tests & Server
```bash
cd backend
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```
