package com.skillswap.service;

import com.skillswap.entity.Session;

import java.util.List;

public interface SessionService {

    Session saveSession(Session session);

    List<Session> getAllSessions();
}