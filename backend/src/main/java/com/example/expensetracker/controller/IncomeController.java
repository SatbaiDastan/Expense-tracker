package com.example.expensetracker.controller;

import com.example.expensetracker.model.Income;
import com.example.expensetracker.model.User;
import com.example.expensetracker.repository.UserRepository;
import com.example.expensetracker.service.IncomeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.YearMonth;
import java.util.List;

@RestController
@RequestMapping("/api/income")
public class IncomeController {

    @Autowired
    private IncomeService incomeService;

    @Autowired
    private UserRepository userRepository;

    private String getCurrentUserId() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        User user = userRepository.findByUsername(userDetails.getUsername()).orElseThrow();
        return user.getId();
    }

    private User getCurrentUser() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userRepository.findByUsername(userDetails.getUsername()).orElseThrow();
    }

    @GetMapping("/current")
    public ResponseEntity<List<Income>> getCurrentMonthIncome(@RequestParam(required = false) String month) {
        String targetMonth = (month == null || month.isBlank()) ? YearMonth.now().toString() : month;
        return ResponseEntity.ok(incomeService.getIncomesByUserAndMonth(getCurrentUserId(), targetMonth));
    }

    @GetMapping
    public List<Income> getAllIncomes() {
        return incomeService.getIncomesByUser(getCurrentUserId());
    }

    @PostMapping("/current")
    public ResponseEntity<Income> saveCurrentMonthIncome(@RequestBody Income income) {
        String targetMonth = (income.getMonth() == null || income.getMonth().isBlank())
                ? YearMonth.now().toString()
                : income.getMonth();

        String targetCurrency = (income.getCurrency() == null || income.getCurrency().isBlank())
                ? getCurrentUser().getCurrency()
                : income.getCurrency();

        return ResponseEntity.ok(
                incomeService.saveOrUpdateIncome(getCurrentUserId(), targetMonth, targetCurrency, income.getAmount()));
    }
}
