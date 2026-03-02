package com.example.expensetracker.controller;

import com.example.expensetracker.model.Budget;
import com.example.expensetracker.model.User;
import com.example.expensetracker.repository.BudgetRepository;
import com.example.expensetracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    @Autowired
    private BudgetRepository budgetRepository;

    @Autowired
    private UserRepository userRepository;

    private String getCurrentUserId() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User user = userRepository.findByUsername(userDetails.getUsername()).get();
        return user.getId();
    }

    private String getCurrentUsername() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userDetails.getUsername();
    }

    @GetMapping
    public List<Budget> getMyBudgets() {
        return budgetRepository.findByUserId(getCurrentUserId());
    }

    @PostMapping
    public Budget saveBudget(@RequestBody Budget budget) {
        String userId = getCurrentUserId();

        // Set currency from user's profile if not provided
        if (budget.getCurrency() == null || budget.getCurrency().isEmpty()) {
            User user = userRepository.findByUsername(getCurrentUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            budget.setCurrency(user.getCurrency());
        }

        Optional<Budget> existing = budgetRepository.findByUserIdAndCategoryAndMonth(
                userId, budget.getCategory(), budget.getMonth());

        if (existing.isPresent()) {
            Budget b = existing.get();
            b.setLimitAmount(budget.getLimitAmount());
            b.setCurrency(budget.getCurrency());
            return budgetRepository.save(b);
        } else {
            budget.setUserId(userId);
            return budgetRepository.save(budget);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteBudget(@PathVariable String id) {
        budgetRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
