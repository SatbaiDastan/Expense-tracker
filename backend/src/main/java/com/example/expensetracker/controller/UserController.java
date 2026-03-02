package com.example.expensetracker.controller;

import com.example.expensetracker.dto.MessageResponse;
import com.example.expensetracker.model.User;
import com.example.expensetracker.repository.UserRepository;
import com.example.expensetracker.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder encoder;

    @Autowired
    private JwtUtils jwtUtils;

    private User getCurrentUser() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userRepository.findByUsername(userDetails.getUsername()).get();
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getUserProfile() {
        User user = getCurrentUser();
        // Remove password for security
        user.setPassword(null);
        return ResponseEntity.ok(user);
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody Map<String, String> request) {
        User user = getCurrentUser();
        String newEmail = request.get("email");

        if (newEmail != null && !newEmail.isEmpty()) {
            if (!newEmail.equals(user.getEmail()) && userRepository.existsByEmail(newEmail)) {
                return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is already in use!"));
            }
            user.setEmail(newEmail);
        }

        userRepository.save(user);
        return ResponseEntity.ok(new MessageResponse("Profile updated successfully!"));
    }

    @PutMapping("/password")
    public ResponseEntity<?> changePassword(@RequestBody Map<String, String> request) {
        User user = getCurrentUser();
        String currentPassword = request.get("currentPassword");
        String newPassword = request.get("newPassword");

        if (!encoder.matches(currentPassword, user.getPassword())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Current password is incorrect!"));
        }

        user.setPassword(encoder.encode(newPassword));
        userRepository.save(user);
        return ResponseEntity.ok(new MessageResponse("Password changed successfully!"));
    }

    @DeleteMapping("/account")
    public ResponseEntity<?> deleteAccount() {
        User user = getCurrentUser();
        userRepository.delete(user);
        return ResponseEntity.ok(new MessageResponse("Account deleted successfully!"));
    }

    @PostMapping("/avatar")
    public ResponseEntity<?> uploadAvatar(@RequestParam("file") MultipartFile file) {
        User user = getCurrentUser();

        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Please select a file to upload"));
        }

        try {
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path uploadPath = Paths.get("uploads");

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            String avatarUrl = "http://localhost:8080/uploads/" + fileName;
            user.setAvatarUrl(avatarUrl);
            userRepository.save(user);

            return ResponseEntity.ok(Map.of("url", avatarUrl, "message", "Avatar uploaded successfully!"));

        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body(new MessageResponse("Could not upload avatar: " + e.getMessage()));
        }
    }

    @PutMapping("/currency")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> updateCurrency(@RequestHeader("Authorization") String token, @RequestBody Map<String, String> request) {
        try {
            String username = jwtUtils.getUserNameFromJwtToken(token.substring(7));
            User user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            String currency = request.get("currency");
            if (currency == null || currency.trim().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("Currency is required"));
            }
            
            user.setCurrency(currency);
            userRepository.save(user);
            
            return ResponseEntity.ok(new MessageResponse("Currency updated successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error updating currency: " + e.getMessage()));
        }
    }
}
