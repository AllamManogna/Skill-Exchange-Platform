package com.skillswap.entity;

import jakarta.persistence.*;
        import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    private String name;

    @Column(unique = true)
    private String email;

    private String password;

    @Column(length = 500)
    private String bio;

    private String profileImage;

    private String role = "USER";
}