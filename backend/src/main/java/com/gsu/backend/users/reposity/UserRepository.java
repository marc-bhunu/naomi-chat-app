package com.gsu.backend.users.reposity;
import com.gsu.backend.users.domain.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmail(String email);
    User findByEmailIgnoreCase(String email);
    Optional<User> findByResetToken(UUID resetToken);
    Optional<User> findByVerificationCode(String verificationCode);
}
