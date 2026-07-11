package com.skillswap.controller;

import com.skillswap.dto.LoginRequest;
import com.skillswap.dto.LoginResponse;
import com.skillswap.security.JwtService;
import com.skillswap.entity.User;
import com.skillswap.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserService userService;
    private final JwtService jwtService;

    public AuthController(UserService userService,JwtService jwtService) {
        this.userService = userService;
        this.jwtService=jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<User> register(@RequestBody User user) {
        return ResponseEntity.ok(userService.registerUser(user));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        Optional<User> user = userService.login(
                request.getEmail(),
                request.getPassword()
        );

        if (user.isPresent()) {

            String token = jwtService.generateToken(user.get().getEmail());

            return ResponseEntity.ok(
                    new LoginResponse(token, "Login Successful")
            );
        }

        return ResponseEntity.badRequest()
                .body("Invalid Email or Password");
    }
}