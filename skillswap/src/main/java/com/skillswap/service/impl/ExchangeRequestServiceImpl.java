package com.skillswap.service.impl;

import com.skillswap.entity.ExchangeRequest;
import com.skillswap.entity.RequestStatus;
import com.skillswap.repository.ExchangeRequestRepository;
import com.skillswap.service.ExchangeRequestService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExchangeRequestServiceImpl implements ExchangeRequestService {

    private final ExchangeRequestRepository repository;

    public ExchangeRequestServiceImpl(ExchangeRequestRepository repository){
        this.repository = repository;
    }

    @Override
    public ExchangeRequest createRequest(ExchangeRequest request){
        return repository.save(request);
    }

    @Override
    public List<ExchangeRequest> getAllRequests(){
        return repository.findAll();
    }

    @Override
    public ExchangeRequest updateRequest(ExchangeRequest request){
        return repository.save(request);
    }
    @Override
    public ExchangeRequest acceptRequest(Long id) {

        ExchangeRequest request = repository.findById(id).orElseThrow();

        request.setStatus(RequestStatus.ACCEPTED);

        return repository.save(request);
    }

    @Override
    public ExchangeRequest rejectRequest(Long id) {

        ExchangeRequest request = repository.findById(id).orElseThrow();

        request.setStatus(RequestStatus.REJECTED);

        return repository.save(request);
    }
}
