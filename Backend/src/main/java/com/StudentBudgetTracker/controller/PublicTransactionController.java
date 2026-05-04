package com.StudentBudgetTracker.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.StudentBudgetTracker.model.Transaction;
import com.StudentBudgetTracker.service.TransactionService;

import lombok.RequiredArgsConstructor;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/public/transactions")
@RequiredArgsConstructor
public class PublicTransactionController {

    private final TransactionService service;

    @PostMapping
    public ResponseEntity<String> addPublicTransaction(@RequestBody Transaction t) throws Exception {
        if (t.getUserId() == null || t.getUserId().isBlank()) {
            t.setUserId("public-user");
        }
        String id = service.addTransaction(t);
        return ResponseEntity.ok(id);
    }
}
