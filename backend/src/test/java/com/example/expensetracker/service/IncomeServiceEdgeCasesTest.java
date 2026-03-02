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
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

public class IncomeServiceEdgeCasesTest {

    @Mock
    private IncomeRepository incomeRepository;

    @InjectMocks
    private IncomeService incomeService;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void shouldReturnEmptyListWhenNoIncomeForMonth() {
        when(incomeRepository.findByUserIdAndMonth("u1", "2026-04")).thenReturn(Collections.emptyList());

        var result = incomeService.getIncomesByUserAndMonth("u1", "2026-04");

        assertTrue(result.isEmpty());
    }

    @Test
    public void shouldReturnAllCurrenciesForMonth() {
        Income usd = new Income("1", "u1", "2026-03", 1200.0, "USD");
        Income kzt = new Income("2", "u1", "2026-03", 500000.0, "KZT");
        when(incomeRepository.findByUserIdAndMonth("u1", "2026-03")).thenReturn(Arrays.asList(usd, kzt));

        var result = incomeService.getIncomesByUserAndMonth("u1", "2026-03");

        assertEquals(2, result.size());
    }

    @Test
    public void shouldCreateIncomeWithMonthAndCurrencyWhenNoExistingRecord() {
        when(incomeRepository.findByUserIdAndMonthAndCurrency("u1", "2026-03", "EUR"))
                .thenReturn(Optional.empty());
        when(incomeRepository.save(any(Income.class))).thenAnswer(inv -> inv.getArgument(0));

        Income created = incomeService.saveOrUpdateIncome("u1", "2026-03", "EUR", 900.0);

        assertEquals("u1", created.getUserId());
        assertEquals("2026-03", created.getMonth());
        assertEquals("EUR", created.getCurrency());
        assertEquals(900.0, created.getAmount(), 0.001);
    }

    @Test
    public void shouldUpdateAmountForExistingCurrencyRecord() {
        Income existing = new Income("42", "u1", "2026-03", 100.0, "RUB");
        when(incomeRepository.findByUserIdAndMonthAndCurrency("u1", "2026-03", "RUB"))
                .thenReturn(Optional.of(existing));
        when(incomeRepository.save(any(Income.class))).thenAnswer(inv -> inv.getArgument(0));

        Income updated = incomeService.saveOrUpdateIncome("u1", "2026-03", "RUB", 300.0);

        assertEquals("42", updated.getId());
        assertEquals(300.0, updated.getAmount(), 0.001);
        assertEquals("RUB", updated.getCurrency());
    }

    @Test
    public void shouldPersistZeroAmountIncome() {
        when(incomeRepository.findByUserIdAndMonthAndCurrency("u1", "2026-03", "USD"))
                .thenReturn(Optional.empty());
        when(incomeRepository.save(any(Income.class))).thenAnswer(inv -> inv.getArgument(0));

        Income created = incomeService.saveOrUpdateIncome("u1", "2026-03", "USD", 0.0);

        assertEquals(0.0, created.getAmount(), 0.001);
    }

    @Test
    public void shouldAllowNegativeAmountWhenPassed() {
        when(incomeRepository.findByUserIdAndMonthAndCurrency("u1", "2026-03", "USD"))
                .thenReturn(Optional.empty());
        when(incomeRepository.save(any(Income.class))).thenAnswer(inv -> inv.getArgument(0));

        Income created = incomeService.saveOrUpdateIncome("u1", "2026-03", "USD", -50.0);

        assertEquals(-50.0, created.getAmount(), 0.001);
    }

    @Test
    public void shouldCreateSeparateRecordsForDifferentCurrenciesInSameMonth() {
        when(incomeRepository.findByUserIdAndMonthAndCurrency("u1", "2026-03", "USD"))
                .thenReturn(Optional.empty());
        when(incomeRepository.findByUserIdAndMonthAndCurrency("u1", "2026-03", "KZT"))
                .thenReturn(Optional.empty());
        when(incomeRepository.save(any(Income.class))).thenAnswer(inv -> inv.getArgument(0));

        incomeService.saveOrUpdateIncome("u1", "2026-03", "USD", 1000.0);
        incomeService.saveOrUpdateIncome("u1", "2026-03", "KZT", 500000.0);

        verify(incomeRepository, times(2)).save(any(Income.class));
    }
}
