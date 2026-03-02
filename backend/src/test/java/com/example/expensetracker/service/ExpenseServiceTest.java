package com.example.expensetracker.service;

import com.example.expensetracker.model.Expense;
import com.example.expensetracker.repository.ExpenseRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

public class ExpenseServiceTest {

    @Mock
    private ExpenseRepository expenseRepository;

    @InjectMocks
    private ExpenseService expenseService;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testGetTotalAmountForUser() {
        String userId = "user123";
        Expense e1 = new Expense();
        e1.setAmount(100.0);
        Expense e2 = new Expense();
        e2.setAmount(250.5);

        List<Expense> expenses = Arrays.asList(e1, e2);

        when(expenseRepository.findByUserId(userId)).thenReturn(expenses);

        double total = expenseService.getTotalAmountForUser(userId);

        assertEquals(350.5, total, 0.001);
    }

    @Test
    public void testGetAverageExpenseForUser() {
        String userId = "user123";
        Expense e1 = new Expense();
        e1.setAmount(100.0);
        Expense e2 = new Expense();
        e2.setAmount(200.0);

        List<Expense> expenses = Arrays.asList(e1, e2);

        when(expenseRepository.findByUserId(userId)).thenReturn(expenses);

        double average = expenseService.getAverageExpenseForUser(userId);

        assertEquals(150.0, average, 0.001);
    }

    @Test
    public void testGetAverageExpenseForUser_Empty() {
        String userId = "user123";
        when(expenseRepository.findByUserId(userId)).thenReturn(Collections.emptyList());

        double average = expenseService.getAverageExpenseForUser(userId);

        assertEquals(0.0, average, 0.001);
    }
}
