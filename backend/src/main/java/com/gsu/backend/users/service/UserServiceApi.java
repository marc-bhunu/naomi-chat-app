package com.gsu.backend.users.service;

import com.gsu.backend.users.domain.entities.User;

import java.util.UUID;

public interface UserServiceApi {
    User findUserByEmail(String email);
    void saveUser(User user);
    User findUserById(UUID userId);
}
