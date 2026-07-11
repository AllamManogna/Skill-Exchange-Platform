package com.skillswap.service.impl;

import com.skillswap.entity.Feedback;
import com.skillswap.repository.FeedbackRepository;
import com.skillswap.service.FeedbackService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FeedbackServiceImpl implements FeedbackService {

    private final FeedbackRepository repository;

    public FeedbackServiceImpl(FeedbackRepository repository){
        this.repository = repository;
    }

    @Override
    public Feedback saveFeedback(Feedback feedback){
        return repository.save(feedback);
    }

    @Override
    public List<Feedback> getAllFeedback(){
        return repository.findAll();
    }
}