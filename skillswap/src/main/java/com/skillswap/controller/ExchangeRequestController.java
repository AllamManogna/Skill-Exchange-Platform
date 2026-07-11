package com.skillswap.controller;

import com.skillswap.entity.ExchangeRequest;
import com.skillswap.service.ExchangeRequestService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class ExchangeRequestController {

    private final ExchangeRequestService service;

    public ExchangeRequestController(ExchangeRequestService service) {
        this.service = service;
    }

    @PostMapping
    public ExchangeRequest createRequest(@RequestBody ExchangeRequest request) {
        return service.createRequest(request);
    }

    @GetMapping
    public List<ExchangeRequest> getRequests() {
        return service.getAllRequests();
    }

    @PutMapping("/{id}/accept")
    public ExchangeRequest acceptRequest(@PathVariable Long id) {
        return service.acceptRequest(id);
    }

    @PutMapping("/{id}/reject")
    public ExchangeRequest rejectRequest(@PathVariable Long id) {
        return service.rejectRequest(id);
    }

}