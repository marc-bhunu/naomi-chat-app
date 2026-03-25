package com.gsu.backend.users.domain;



import com.gsu.backend.users.domain.enums.Role;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RegisterRequest {
    @NotBlank(message = "First name must not be empty")
    private String firstName;
    @NotBlank(message = "Last Name must not be blank")
    private String lastName;

    @NotBlank(message = "Email must not be blank")
    private String email;

    @NotBlank(message = "Password must not be blank")
    private String password;

    @NotNull(message = "User role must not be blank")
    private Role role;
}
