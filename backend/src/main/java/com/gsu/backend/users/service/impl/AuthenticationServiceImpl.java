package com.gsu.backend.users.service.impl;



import com.gsu.backend.users.domain.dto.UserProfileResponseDto;
import com.gsu.backend.users.config.JwtService;
import com.gsu.backend.users.domain.AuthenticationRequest;
import com.gsu.backend.users.domain.EmailVerificationRequest;
import com.gsu.backend.users.domain.RefreshTokenRequest;
import com.gsu.backend.users.domain.RegisterRequest;
import com.gsu.backend.users.domain.dto.*;
import com.gsu.backend.users.domain.entities.RefreshToken;
import com.gsu.backend.users.domain.entities.User;
import com.gsu.backend.users.exceptions.*;
import com.gsu.backend.users.mappers.UserMapper;
import com.gsu.backend.users.reposity.RefreshTokenRepository;
import com.gsu.backend.users.reposity.UserRepository;
import com.gsu.backend.users.service.AuthenticationService;
import jakarta.mail.MessagingException;
import jakarta.persistence.EntityNotFoundException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.*;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {
    private final UserMapper userMapper;
    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final EmailService emailService;


    @Value("${security.jwt.expiration-time-ms}")
    private String tokenExpirationTime;

    @Value("${spring.application.front-end-url}")
    private String frontEndUrl;

    @Value("${security.jwt.refresh-expiration}")
    private String refreshTokenExpirationTime;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);


    public LocalDateTime calculateExpiryDate() {
        return LocalDateTime.now().plusMinutes(15);
    }

    private String generateVerificationCode() {
        Random random = new Random();
        int code = random.nextInt(900000) + 100000;
        return String.valueOf(code);
    }

    public void sendVerificationEmail(User user) {
        String subject = "Verify Email Address";
        try {
            emailService.sendVerificationEmail(user.getEmail(), subject, user.getVerificationCode());
        } catch (MessagingException e) {
            throw new RuntimeException("Failed to send verification email", e);
        }
    }

    public void sendPasswordResetEmail(String email, String resetLink) {
        try {
            emailService.sendPasswordResetEmail(email, "Reset Your Password", resetLink);
        } catch (MessagingException e) {
            throw new RuntimeException(e);
        }

    }

    @Override
    public AuthenticationResponse register(RegisterRequest registerRequest) {

        var userFound = userRepository.findByEmail(registerRequest.getEmail());
        if (userFound.isPresent()) {
            throw new EmailAlreadyTakenException("email", "Email address already taken");
        }
        var user = User.builder()
                .firstName(registerRequest.getFirstName())
                .lastName(registerRequest.getLastName())
                .email(registerRequest.getEmail())
                .password(encoder.encode(registerRequest.getPassword()))
                .role(registerRequest.getRole())
                .enabled(false)
                .verificationCode(generateVerificationCode())
                .verificationCodeExpiryDate(calculateExpiryDate())
                .build();
        userRepository.save(user);
        var jwtToken = jwtService.generateToken(user);

        sendVerificationEmail(user);

        var userDetails = LoginUserResponseDto.builder()
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .build();
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .tokenExpiry(tokenExpirationTime)
                .user(userDetails)
                .refreshToken(null)
                .build();
    }

    @Override
    public AuthenticationResponse authenticate(AuthenticationRequest authenticateRequest) {

        User user = userRepository.findByEmail(authenticateRequest.getEmail())
                .orElseThrow(() -> new AccountNotFoundException("email", "We couldn't find an account associated with this email."));

        if (!user.isEnabled()) {
            throw new AccountNotVerifiedException("email", "User account not verified");
        }

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        authenticateRequest.getEmail(),
                        authenticateRequest.getPassword()
                )
        );

        var jwtToken = jwtService.generateToken(user);

        String generateRefreshToken = jwtService.generateRefreshToken(user);

        // Check if users already has a refresh token
        List<RefreshToken> existingTokens = refreshTokenRepository.findByUser_Email(user.getEmail());
        RefreshToken refreshToken;

        if (!existingTokens.isEmpty()) {
            // Update existing token
            refreshToken = existingTokens.get(0);
            refreshToken.setToken(generateRefreshToken);
            refreshToken.setExpiryDate(Date.from(Instant.now().plusMillis(Long.parseLong(refreshTokenExpirationTime))));
            refreshToken.setRevoked(false);

        } else {
            refreshToken = RefreshToken.builder()
                    .token(generateRefreshToken)
                    .expiryDate(Date.from(Instant.now().plusMillis(Long.parseLong(refreshTokenExpirationTime))))
                    .revoked(false)
                    .user(user)
                    .build();
        }

        refreshTokenRepository.save(refreshToken);

        var userDetails = LoginUserResponseDto.builder()
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .role(user.getRole())
                .enabled(user.isEnabled())
                .build();

        return AuthenticationResponse.builder()
                .token(jwtToken)
                .refreshToken(generateRefreshToken)
                .tokenExpiry(tokenExpirationTime)
                .user(userDetails)
                .build();
    }

    @Transactional
    @Override
    public EmailVerificationResponse verifyEmail(EmailVerificationRequest emailVerificationRequest) {

        User user = userRepository.findByEmail(emailVerificationRequest.getEmail())
                .orElseThrow(() -> new EntityNotFoundException("User not found with email: " + emailVerificationRequest.getEmail()));

        if (user.isEnabled()) {
            throw new IllegalStateException("Email already verified");
        }

        if (user.getVerificationCode() == null || !user.getVerificationCode().equals(emailVerificationRequest.getVerificationCode())) {
            throw new InvalidOtpException("otp", "The verification code is invalid or expired");
        }

        if (user.getVerificationCodeExpiryDate() == null ||
                LocalDateTime.now().isAfter(user.getVerificationCodeExpiryDate())) {
            throw new IllegalArgumentException("Verification code has expired");
        }

        user.setEnabled(true);
        user.setVerificationCode(null);
        user.setVerificationCodeExpiryDate(null);
        userRepository.save(user);

        return EmailVerificationResponse.builder()
                .message("Email verified successfully")
                .email(user.getEmail())
                .verified(true)
                .build();
    }

    @Override
    public EmailVerificationResponse resendVerificationCode(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.isEnabled()) {
            throw new IllegalStateException("Email already verified");
        }

        user.setVerificationCode(generateVerificationCode());
        user.setVerificationCodeExpiryDate(calculateExpiryDate());

        userRepository.save(user);

        sendVerificationEmail(user);

        return EmailVerificationResponse.builder()
                .email(user.getEmail())
                .verified(false)
                .message("Verification code resent successfully")
                .build();
    }

    @Override
    public AuthenticationResponse refreshToken(RefreshTokenRequest refreshTokenRequest) {
        try {
            String refreshToken = refreshTokenRequest.getRefreshToken() ;
            Optional<RefreshToken> refreshTokenFromDb = refreshTokenRepository.findByToken(refreshToken);

            if(refreshTokenFromDb.isEmpty() || refreshTokenFromDb.get().getExpiryDate().before(new Date()) || refreshTokenFromDb.get().isRevoked()) {
                throw new IllegalArgumentException("Invalid");
            }

            RefreshToken validRefreshToken = refreshTokenFromDb.get();
            User userDetails = validRefreshToken.getUser();

            String newJwt = jwtService.generateToken(userDetails);
            String newRefreshToken = jwtService.generateRefreshToken(userDetails);

            validRefreshToken.setToken(newRefreshToken);
            validRefreshToken.setExpiryDate(Date.from(Instant.now().plusMillis(Long.parseLong(refreshTokenExpirationTime))));

            refreshTokenRepository.save(validRefreshToken);

            var user = userRepository.findById(refreshTokenFromDb.get().getUser().getId()).orElseThrow(
                    () -> new RuntimeException("User not found")
            );

            var userDto= LoginUserResponseDto.builder()
                    .firstName(user.getFirstName())
                    .lastName(user.getLastName())
                    .email(user.getEmail())
                    .role(user.getRole())
                    .enabled(user.isEnabled())

                    .build();

            return AuthenticationResponse.builder()
                    .token(newJwt)
                    .user(userDto)
                    .refreshToken(newRefreshToken)
                    .tokenExpiry(tokenExpirationTime)
                    .build();
        } catch(Exception ex) {
            log.info(refreshTokenRequest.getRefreshToken(), "Refresh token request failed: {}", ex.getMessage());
            throw new IllegalArgumentException("Invalid refresh token");
        }
    }

    public void logout(HttpServletRequest httpServletRequest) {
        try {
            String authHeader = httpServletRequest.getHeader("Authorization");
            if(authHeader != null && authHeader.startsWith("Bearer ")) {
                String jwt = authHeader.substring(7);
                String username = jwtService.extractUsername(jwt);

                List<RefreshToken> refreshTokens = refreshTokenRepository.findByUser_Email(username);
                for (RefreshToken token : refreshTokens) {
                    token.setRevoked(true);
                }
                refreshTokenRepository.saveAll(refreshTokens);
            }

            ResponseEntity.ok("Logged out successfully !!");
        } catch (Exception ex) {
            ResponseEntity.internalServerError().body(ex);
        }
    }



    @Override
    public SentResetEmailLinkResponse sendEmailResetLink(String email) {
        var user = userRepository
                .findByEmail(email)
                .orElseThrow(() -> new AccountNotFoundException("email", "No Account associated with this email, please register"));

        if (user.getResetToken() != null && user.getResetTokenExpiryDate().isAfter(LocalDateTime.now())) {
            throw new ResetLinkAlreadySent("email", "Link sent already, try again in 15mins");
        }

        UUID token = UUID.randomUUID();
        user.setResetToken(token);
        user.setResetTokenExpiryDate(LocalDateTime.now().plusMinutes(4));

        String resetLink = frontEndUrl+"/reset-password/" +token;

        sendPasswordResetEmail(email, resetLink);

        userRepository.save(user);

        return SentResetEmailLinkResponse.builder()
                .message("Reset link sent successfully to ")
                .build();
    }

    @Override
    public UserVerifiedResponse userVerified(String email) {
        Optional<User> user =  userRepository.findByEmail(email);
        if(user.isPresent() && user.get().isEnabled()) {
            return UserVerifiedResponse.builder()
                    .enabled(user.get().isEnabled())
                    .build();
        }
        return UserVerifiedResponse.builder()
                .enabled(false)
                .build();
    }

    @Override
    public PasswordResetSuccessResponse resetPassword(UUID token, String password) {
        var user = userRepository
                .findByResetToken(token)
                .orElseThrow(() -> new InvalidResetPasswordToken("password", "Reset token invalid try resending reset link"));

        if (user.getResetTokenExpiryDate().isBefore(LocalDateTime.now())) {
            throw new InvalidResetPasswordToken("password","Reset token expired try resending reset link");
        }

        user.setPassword(encoder.encode(password));
        user.setResetToken(null);
        user.setResetTokenExpiryDate(null);
        userRepository.save(user);
        return PasswordResetSuccessResponse.builder()
                .message("Password reset link sent successfully")
                .build();
    }

    @Override
    public UserProfileResponseDto getUserProfile(String email) {
        User foundUser =  userRepository.findByEmailIgnoreCase(email);
        return userMapper.toDto(foundUser);
    }


}
