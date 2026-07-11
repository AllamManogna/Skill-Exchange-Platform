package com.skillswap.controller;

import com.skillswap.entity.User;
import com.skillswap.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @GetMapping
    public List<User> getAllUsers() {
        return service.getAllUsers();
    }

    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return service.getUserById(id).orElse(null);
    }
    @GetMapping("/profile")
    public User getProfile() {
        return service.getProfile();
    }

    @PutMapping("/profile")
    public User updateProfile(@RequestBody User user) {
        return service.updateProfile(user);
    }
    @PutMapping
    public User updateUser(@RequestBody User user) {
        return service.updateUser(user);
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        service.deleteUser(id);
    }
}