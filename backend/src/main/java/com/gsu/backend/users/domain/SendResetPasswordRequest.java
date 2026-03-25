package com.gsu.backend.users.domain;

import jakarta.validation.constraints.Email;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SendResetPasswordRequest {
    @Email(message = "Email must not be blank")
    private String email;
}
