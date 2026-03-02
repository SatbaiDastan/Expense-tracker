package com.example.expensetracker.service;

import com.example.expensetracker.model.Income;
import com.example.expensetracker.repository.IncomeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

public class IncomeServiceTest {

    @Mock
    private IncomeRepository incomeRepository;

    @InjectMocks
    private IncomeService incomeService;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testGetIncomeByUserAndMonth_Found() {
        Income income = new Income("1", "u1", "2026-03", 5000.0, "USD");
        when(incomeRepository.findByUserIdAndMonth("u1", "2026-03")).thenReturn(Arrays.asList(income));

        var result = incomeService.getIncomesByUserAndMonth("u1", "2026-03");

        assertEquals(1, result.size());
        assertEquals(5000.0, result.get(0).getAmount(), 0.001);
    }

    @Test
    public void testGetIncomeByUserAndMonth_Empty() {
        when(incomeRepository.findByUserIdAndMonth("u1", "2026-03")).thenReturn(Collections.emptyList());

        var result = incomeService.getIncomesByUserAndMonth("u1", "2026-03");

        assertEquals(0, result.size());
    }

    @Test
    public void testGetIncomesByUser() {
        Income i1 = new Income("1", "u1", "2026-02", 4000.0, "USD");
        Income i2 = new Income("2", "u1", "2026-03", 4500.0, "USD");
        when(incomeRepository.findByUserId("u1")).thenReturn(Arrays.asList(i1, i2));

        var result = incomeService.getIncomesByUser("u1");

        assertEquals(2, result.size());
        assertEquals("2026-03", result.get(1).getMonth());
    }

    @Test
    public void testGetIncomesByUser_Empty() {
        when(incomeRepository.findByUserId("u1")).thenReturn(Collections.emptyList());

        var result = incomeService.getIncomesByUser("u1");

        assertTrue(result.isEmpty());
    }

    @Test
    public void testSaveOrUpdateIncome_CreatesNew() {
        String userId = "u1";
        String month = "2026-03";
        String currency = "KZT";
        double amount = 5000.0;
        Income saved = new Income("10", "u1", "2026-03", 5000.0, "KZT");
        when(incomeRepository.findByUserIdAndMonthAndCurrency(userId, month, currency)).thenReturn(Optional.empty());
        when(incomeRepository.save(any(Income.class))).thenReturn(saved);

        Income result = incomeService.saveOrUpdateIncome(userId, month, currency, amount);

        assertEquals("10", result.getId());
        verify(incomeRepository).save(any(Income.class));
    }

    @Test
    public void testSaveOrUpdateIncome_UpdatesExisting() {
        String userId = "u1";
        String month = "2026-03";
        String currency = "EUR";
        double amount = 5200.0;
        Income existing = new Income("20", "u1", "2026-03", 3000.0, "USD");
        existing.setCurrency(currency);
        when(incomeRepository.findByUserIdAndMonthAndCurrency(userId, month, currency)).thenReturn(Optional.of(existing));
        when(incomeRepository.save(any(Income.class))).thenAnswer(inv -> inv.getArgument(0));

        Income result = incomeService.saveOrUpdateIncome(userId, month, currency, amount);

        assertEquals("20", result.getId());
        assertEquals(5200.0, result.getAmount(), 0.001);
        assertEquals("EUR", result.getCurrency());
    }
}
