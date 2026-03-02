package com.example.expensetracker.repository;

import com.example.expensetracker.model.Category;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface CategoryRepository extends MongoRepository<Category, String> {
    List<Category> findByUserIdOrUserIdIsNull(String userId);
}
