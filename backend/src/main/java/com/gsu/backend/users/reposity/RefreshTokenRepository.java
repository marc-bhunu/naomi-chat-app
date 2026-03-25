package com.gsu.backend.users.reposity;

import com.gsu.backend.users.domain.entities.RefreshToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface RefreshTokenRepository extends JpaRepository<RefreshToken, UUID> {
    List<RefreshToken> findByUser_Email(final String userName);
    Optional<RefreshToken> findByToken(String token);
}
