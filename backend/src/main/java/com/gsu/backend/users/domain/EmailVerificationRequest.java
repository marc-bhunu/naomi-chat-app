package com.gsu.backend.users.domain;


import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EmailVerificationRequest {
    @NotBlank(message = "Invalid email address")
    String email;
    @NotBlank(message = "Invalid verification code")
    String verificationCode;
}
