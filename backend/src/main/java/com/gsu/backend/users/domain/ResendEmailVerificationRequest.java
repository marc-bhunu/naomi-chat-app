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
public class ResendEmailVerificationRequest  {
    @NotBlank(message = "Invalid email address")
    String email;
}

