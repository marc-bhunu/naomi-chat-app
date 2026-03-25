package com.gsu.backend.users.mappers;

import com.gsu.backend.users.domain.dto.UserProfileResponseDto;
import com.gsu.backend.users.domain.dto.UserDetailsResponseDto;
import com.gsu.backend.users.domain.entities.User;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface UserMapper {
    UserProfileResponseDto toDto (User user);
    UserDetailsResponseDto toDetailsDto(User user);
}
