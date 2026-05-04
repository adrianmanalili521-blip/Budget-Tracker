package com.StudentBudgetTracker.config;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Configuration;

import com.StudentBudgetTracker.model.Transaction;
import com.StudentBudgetTracker.repository.TransactionRepository;

import lombok.RequiredArgsConstructor;

@Configuration
@ConditionalOnProperty(prefix = "seed", name = "enabled", havingValue = "true")
@RequiredArgsConstructor
public class SeedDataConfig implements CommandLineRunner {

    private final TransactionRepository repository;

    @Value("${seed.user-id:sample-user-id}")
    private String userId;

    @Override
    public void run(String... args) throws Exception {
        List<Transaction> transactions = List.of(
            new Transaction(null, "income", "Salary", 3200.00, "Monthly salary deposit", "2026-05-01", userId),
            new Transaction(null, "expense", "Rent", 950.00, "May rent payment", "2026-05-02", userId),
            new Transaction(null, "expense", "Groceries", 145.75, "Weekly groceries", "2026-05-03", userId),
            new Transaction(null, "expense", "Utilities", 80.20, "Electricity and water", "2026-05-03", userId),
            new Transaction(null, "expense", "Transport", 40.00, "Bus pass and rides", "2026-05-04", userId),
            new Transaction(null, "income", "Freelance", 450.00, "Side gig payment", "2026-05-04", userId)
        );

        for (Transaction transaction : transactions) {
            repository.save(transaction);
        }

        System.out.println("Seeded " + transactions.size() + " transactions for userId='" + userId + "'.");
        System.exit(0);
    }
}
