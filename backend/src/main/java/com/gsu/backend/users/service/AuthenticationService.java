package com.gsu.backend.users.service;

import com.gsu.backend.users.domain.dto.UserProfileResponseDto;
import com.gsu.backend.users.domain.AuthenticationRequest;
import com.gsu.backend.users.domain.EmailVerificationRequest;
import com.gsu.backend.users.domain.RefreshTokenRequest;
import com.gsu.backend.users.domain.RegisterRequest;
import com.gsu.backend.users.domain.dto.*;
import jakarta.servlet.http.HttpServletRequest;

import java.util.UUID;

public interface AuthenticationService {
    AuthenticationResponse register(RegisterRequest registerRequest);
    AuthenticationResponse authenticate(AuthenticationRequest authenticateRequest);
    EmailVerificationResponse verifyEmail(EmailVerificationRequest emailVerificationRequest);
    EmailVerificationResponse resendVerificationCode(String email);
    AuthenticationResponse refreshToken(RefreshTokenRequest refreshTokenRequest);
    void logout(HttpServletRequest request);
    SentResetEmailLinkResponse sendEmailResetLink(String email);
    UserVerifiedResponse userVerified(String email);
    PasswordResetSuccessResponse resetPassword(UUID token, String password);
    UserProfileResponseDto getUserProfile(String email);
}
