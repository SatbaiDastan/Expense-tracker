package com.example.expensetracker.service;

import com.example.expensetracker.model.Income;
import com.example.expensetracker.repository.IncomeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class IncomeService {

    @Autowired
    private IncomeRepository incomeRepository;

    public List<Income> getIncomesByUserAndMonth(String userId, String month) {
        return incomeRepository.findByUserIdAndMonth(userId, month);
    }

    public List<Income> getIncomesByUser(String userId) {
        return incomeRepository.findByUserId(userId);
    }

    public Income saveOrUpdateIncome(String userId, String month, String currency, double amount) {
        Optional<Income> existing = incomeRepository.findByUserIdAndMonthAndCurrency(userId, month, currency);
        if (existing.isPresent()) {
            Income toUpdate = existing.get();
            toUpdate.setAmount(amount);
            return incomeRepository.save(toUpdate);
        }

        Income newIncome = new Income();
        newIncome.setUserId(userId);
        newIncome.setMonth(month);
        newIncome.setCurrency(currency);
        newIncome.setAmount(amount);
        return incomeRepository.save(newIncome);
    }
}
