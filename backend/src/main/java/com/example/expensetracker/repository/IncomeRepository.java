package com.example.expensetracker.repository;

import com.example.expensetracker.model.Income;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface IncomeRepository extends MongoRepository<Income, String> {
    List<Income> findByUserIdAndMonth(String userId, String month);

    Optional<Income> findByUserIdAndMonthAndCurrency(String userId, String month, String currency);

    List<Income> findByUserId(String userId);
}
