package com.rakshaverse.security;

import com.rakshaverse.model.RevokedToken;
import com.rakshaverse.repository.RevokedTokenRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class TokenRevocationService {

    private final RevokedTokenRepository revokedTokenRepository;

    public TokenRevocationService(RevokedTokenRepository revokedTokenRepository) {
        this.revokedTokenRepository = revokedTokenRepository;
    }

    @Transactional
    public void revokeToken(String tokenId, String userEmail, Instant expiresAt) {
        if (tokenId == null || tokenId.isBlank()) {
            return;
        }
        if (revokedTokenRepository.existsByTokenId(tokenId)) {
            return;
        }
        RevokedToken revoked = new RevokedToken();
        revoked.setTokenId(tokenId);
        revoked.setUserEmail(userEmail);
        revoked.setExpiresAt(expiresAt);
        revokedTokenRepository.save(revoked);
    }

    @Transactional(readOnly = true)
    public boolean isRevoked(String tokenId) {
        return tokenId == null || revokedTokenRepository.existsByTokenId(tokenId);
    }
}
