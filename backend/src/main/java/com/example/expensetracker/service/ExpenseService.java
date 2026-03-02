package com.example.expensetracker.service;

import com.example.expensetracker.model.Expense;
import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ExpenseService {
    @Autowired
    private ExpenseRepository expenseRepository;

    public List<Expense> getAllExpenses(String userId) {
        return expenseRepository.findByUserId(userId);
    }

    public Optional<Expense> getExpenseById(String id) {
        return expenseRepository.findById(id);
    }

    public Expense createExpense(Expense expense) {
        return expenseRepository.save(expense);
    }

    public Expense updateExpense(String id, Expense expenseDetails) {
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        expense.setTitle(expenseDetails.getTitle());
        expense.setAmount(expenseDetails.getAmount());
        expense.setCategory(expenseDetails.getCategory());
        expense.setDate(expenseDetails.getDate());
        expense.setDescription(expenseDetails.getDescription());
        if (expenseDetails.getCurrency() != null && !expenseDetails.getCurrency().isEmpty()) {
            expense.setCurrency(expenseDetails.getCurrency());
        }

        return expenseRepository.save(expense);
    }

    public void deleteExpense(String id) {
        expenseRepository.deleteById(id);
    }

    public double getTotalAmountForUser(String userId) {
        return expenseRepository.findByUserId(userId).stream()
                .mapToDouble(Expense::getAmount)
                .sum();
    }

    public double getAverageExpenseForUser(String userId) {
        List<Expense> expenses = expenseRepository.findByUserId(userId);
        if (expenses.isEmpty())
            return 0.0;
        return expenses.stream()
                .mapToDouble(Expense::getAmount)
                .average()
                .orElse(0.0);
    }
}
