package com.skillswap.service.impl;

import com.skillswap.entity.Session;
import com.skillswap.repository.SessionRepository;
import com.skillswap.service.SessionService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SessionServiceImpl implements SessionService {

    private final SessionRepository repository;

    public SessionServiceImpl(SessionRepository repository){
        this.repository = repository;
    }

    @Override
    public Session saveSession(Session session){
        return repository.save(session);
    }

    @Override
    public List<Session> getAllSessions(){
        return repository.findAll();
    }
}