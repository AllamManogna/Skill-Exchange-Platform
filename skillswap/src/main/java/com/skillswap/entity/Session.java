package com.skillswap.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "sessions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Session {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long sessionId;

    @OneToOne
    @JoinColumn(name = "request_id")
    private ExchangeRequest request;

    private LocalDate sessionDate;

    private LocalTime sessionTime;

    @Enumerated(EnumType.STRING)
    private RequestStatus status;
}