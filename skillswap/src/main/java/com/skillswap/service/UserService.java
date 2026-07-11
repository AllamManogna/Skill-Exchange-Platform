package com.skillswap.service;

import com.skillswap.entity.User;

import java.util.List;
import java.util.Optional;

public interface UserService {

    User registerUser(User user);

    Optional<User> login(String email, String password);

    List<User> getAllUsers();

    Optional<User> getUserById(Long id);

    User updateUser(User user);

    void deleteUser(Long id);
    User getProfile();

    User updateProfile(User user);
}