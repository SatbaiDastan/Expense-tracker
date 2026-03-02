package com.example.expensetracker.controller;

import com.example.expensetracker.model.Expense;
import com.example.expensetracker.service.ExpenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.example.expensetracker.model.User;
import com.example.expensetracker.repository.UserRepository;
import com.example.expensetracker.service.ExportService;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import java.io.IOException;
import java.io.ByteArrayInputStream;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {
    @Autowired
    private ExpenseService expenseService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ExportService exportService;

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
    public List<Expense> getAllExpenses() {
        String userId = getCurrentUserId();
        List<Expense> expenses = expenseService.getAllExpenses(userId);
        return expenses;
    }

    @PostMapping
    public Expense createExpense(@RequestBody Expense expense) {
        String userId = getCurrentUserId();
        expense.setUserId(userId);
        
        // Set currency from user's profile if not provided
        if (expense.getCurrency() == null || expense.getCurrency().isEmpty()) {
            User user = userRepository.findByUsername(getCurrentUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            expense.setCurrency(user.getCurrency());
        }
        
        Expense created = expenseService.createExpense(expense);
        return created;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Expense> getExpenseById(@PathVariable String id) {
        try {
            Expense expense = expenseService.getExpenseById(id)
                    .orElseThrow(() -> {
                        return new RuntimeException("Expense not found");
                    });

            if (!expense.getUserId().equals(getCurrentUserId())) {
                return ResponseEntity.status(403).build();
            }

            return ResponseEntity.ok(expense);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Expense> updateExpense(@PathVariable String id, @RequestBody Expense expenseDetails) {
        Expense expense = expenseService.getExpenseById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        if (!expense.getUserId().equals(getCurrentUserId())) {
            return ResponseEntity.status(403).build();
        }

        return ResponseEntity.ok(expenseService.updateExpense(id, expenseDetails));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteExpense(@PathVariable String id) {
        Expense expense = expenseService.getExpenseById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        if (!expense.getUserId().equals(getCurrentUserId())) {
            return ResponseEntity.status(403).build();
        }

        expenseService.deleteExpense(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/export/pdf")
    public ResponseEntity<InputStreamResource> downloadPdf() {
        String userId = getCurrentUserId();
        List<Expense> expenses = expenseService.getAllExpenses(userId);
        ByteArrayInputStream bis = exportService.exportToPdf(expenses);

        HttpHeaders headers = new HttpHeaders();
        headers.add("Content-Disposition", "attachment; filename=expenses.pdf");

        return ResponseEntity
                .ok()
                .headers(headers)
                .contentType(MediaType.APPLICATION_PDF)
                .body(new InputStreamResource(bis));
    }

    @GetMapping("/export/excel")
    public ResponseEntity<InputStreamResource> downloadExcel() throws IOException {
        String userId = getCurrentUserId();
        List<Expense> expenses = expenseService.getAllExpenses(userId);
        ByteArrayInputStream bis = exportService.exportToExcel(expenses);

        HttpHeaders headers = new HttpHeaders();
        headers.add("Content-Disposition", "attachment; filename=expenses.xlsx");

        return ResponseEntity
                .ok()
                .headers(headers)
                .contentType(
                        MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
                .body(new InputStreamResource(bis));
    }
}
