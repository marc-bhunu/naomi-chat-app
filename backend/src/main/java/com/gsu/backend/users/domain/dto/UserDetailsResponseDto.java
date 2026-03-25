package com.gsu.backend.users.domain.dto;


import com.gsu.backend.users.domain.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@AllArgsConstructor
@RequiredArgsConstructor
@Builder
public class UserDetailsResponseDto {
    private String firstName;
    private String lastName;
    private String email;
    private boolean enabled;
    private Role role;
}
