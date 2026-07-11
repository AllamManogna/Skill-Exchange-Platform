package com.skillswap.controller;

import com.skillswap.entity.Session;
import com.skillswap.service.SessionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "*")
public class SessionController {

    private final SessionService service;

    public SessionController(SessionService service) {
        this.service = service;
    }

    @PostMapping
    public Session createSession(@RequestBody Session session) {
        return service.saveSession(session);
    }

    @GetMapping
    public List<Session> getSessions() {
        return service.getAllSessions();
    }
}