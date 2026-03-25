package com.gsu.backend.users.controller;




import com.gsu.backend.users.domain.*;
import com.gsu.backend.users.domain.dto.*;
import com.gsu.backend.users.service.AuthenticationService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationService authenticationService;

    @PostMapping("/register")
    public ResponseEntity<AuthenticationResponse> register(@Valid @RequestBody RegisterRequest registerRequest) {
        AuthenticationResponse authenticationResponse = authenticationService.register(registerRequest);
        return new ResponseEntity<>(authenticationResponse, HttpStatus.CREATED);
    }

    @PostMapping("/authenticate")
    public ResponseEntity<AuthenticationResponse> authenticate(
            @Valid @RequestBody AuthenticationRequest request,
            HttpServletResponse response) {
        AuthenticationResponse authResponse = authenticationService.authenticate(request);
        ResponseCookie cookie = ResponseCookie.from("refreshToken", authResponse.getRefreshToken())
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(Duration.ofDays(7))
                .sameSite("Strict")
                .build();

        response.addHeader("Set-Cookie", cookie.toString());
        var res = AuthenticationResponse.builder()
                .token(authResponse.getToken())
                .user(authResponse.getUser())
                .tokenExpiry(authResponse.getTokenExpiry())
                .build();
        return new ResponseEntity<>(
                res,
                HttpStatus.OK
        );
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<AuthenticationResponse> refreshToken(HttpServletRequest request, HttpServletResponse response)
    {
        Cookie[] cookies = request.getCookies();
        String refreshToken = null;
        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if ("refreshToken".equals(cookie.getName())) {
                    refreshToken = cookie.getValue();
                }
            }
        }

        if (refreshToken == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        AuthenticationResponse authResponse = authenticationService.refreshToken(new RefreshTokenRequest(refreshToken));


        ResponseCookie cookie = ResponseCookie.from("refreshToken", authResponse.getRefreshToken())
                .httpOnly(true)
                .secure(false)
                .path("/")
                .maxAge(Duration.ofDays(7))
                .sameSite("Strict")
                .build();
        response.addHeader("Set-Cookie", cookie.toString());

        return  new ResponseEntity<>(
                AuthenticationResponse.builder()
                        .user(authResponse.getUser())
                        .token(authResponse.getToken())
                        .tokenExpiry(authResponse.getTokenExpiry())
                        .build(),
                HttpStatus.OK
        );
    }


    @PostMapping("/verify")
    public ResponseEntity<EmailVerificationResponse> verifyEmail(@Valid @RequestBody EmailVerificationRequest emailVerificationRequest) {
        EmailVerificationResponse emailVerificationResponse = authenticationService.verifyEmail(emailVerificationRequest);
        return new ResponseEntity<>(emailVerificationResponse, HttpStatus.OK);
    }

    @PostMapping("/resend-verification-code")
    public ResponseEntity<EmailVerificationResponse> resendVerificationCode(@Valid @RequestBody ResendEmailVerificationRequest resendEmailVerificationRequest) {
        EmailVerificationResponse emailVerificationResponse = authenticationService.resendVerificationCode(resendEmailVerificationRequest.getEmail());
        return new ResponseEntity<>(emailVerificationResponse, HttpStatus.OK);
    }

    @GetMapping("/verification-status/{email}")
    public ResponseEntity<UserVerifiedResponse> register(@PathVariable String email) {
       UserVerifiedResponse userVerifiedResponse = authenticationService.userVerified(email);
       return new ResponseEntity<>(userVerifiedResponse, HttpStatus.OK);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<SentResetEmailLinkResponse> forgotPassword(@Valid @RequestBody SendResetPasswordRequest sendResetPasswordRequest) {
        SentResetEmailLinkResponse sentResetEmailLinkResponse = authenticationService.sendEmailResetLink(sendResetPasswordRequest.getEmail());
        return new ResponseEntity<>(sentResetEmailLinkResponse, HttpStatus.OK);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<PasswordResetSuccessResponse> resetPassword(@Valid @RequestBody ResetPasswordRequest resetPasswordRequest) {
            PasswordResetSuccessResponse passwordResetSuccessResponse = authenticationService.resetPassword(resetPasswordRequest.getToken(), resetPasswordRequest.getPassword());
            return new ResponseEntity<>(passwordResetSuccessResponse, HttpStatus.OK);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request, HttpServletResponse response) {
        authenticationService.logout(request);

        ResponseCookie clearCookie = ResponseCookie.from("refreshToken", "")
                .httpOnly(true)
                .secure(true)
                .path("/api/v1/auth/refresh-token")
                .maxAge(0)
                .sameSite("Strict")
                .build();
        response.addHeader("Set-Cookie", clearCookie.toString());

        return ResponseEntity.ok("Logged out");
    }

}
