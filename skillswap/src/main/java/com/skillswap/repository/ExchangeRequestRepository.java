package com.skillswap.repository;

import com.skillswap.entity.ExchangeRequest;
import com.skillswap.entity.RequestStatus;
import com.skillswap.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExchangeRequestRepository extends JpaRepository<ExchangeRequest, Long> {

    List<ExchangeRequest> findBySender(User sender);

    List<ExchangeRequest> findByReceiver(User receiver);

    List<ExchangeRequest> findByStatus(RequestStatus status);
}