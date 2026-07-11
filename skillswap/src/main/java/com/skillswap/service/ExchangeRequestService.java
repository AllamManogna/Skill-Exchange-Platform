package com.skillswap.service;

import com.skillswap.entity.ExchangeRequest;

import java.util.List;

public interface ExchangeRequestService {

    ExchangeRequest createRequest(ExchangeRequest request);

    List<ExchangeRequest> getAllRequests();

    ExchangeRequest updateRequest(ExchangeRequest request);
    ExchangeRequest acceptRequest(Long id);

    ExchangeRequest rejectRequest(Long id);
}