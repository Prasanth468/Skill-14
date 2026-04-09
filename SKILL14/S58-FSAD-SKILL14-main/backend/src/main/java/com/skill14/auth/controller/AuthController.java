package com.skill14.auth.controller;

import com.skill14.auth.entity.User;
import com.skill14.auth.model.LoginRequest;
import com.skill14.auth.model.RegisterRequest;
import com.skill14.auth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // ─── Register ────────────────────────────────────────────────────────────
    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@RequestBody RegisterRequest req) {
        Map<String, String> response = new HashMap<>();

        if (userRepository.existsByUsername(req.getUsername())) {
            response.put("message", "Username already taken");
            return ResponseEntity.badRequest().body(response);
        }

        if (userRepository.existsByEmail(req.getEmail())) {
            response.put("message", "Email already registered");
            return ResponseEntity.badRequest().body(response);
        }

        User user = User.builder()
                .username(req.getUsername())
                .email(req.getEmail())
                .password(req.getPassword())
                .build();

        userRepository.save(user);
        response.put("message", "User registered successfully");
        return ResponseEntity.ok(response);
    }

    // ─── Login ────────────────────────────────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginRequest req) {
        Map<String, Object> response = new HashMap<>();

        Optional<User> userOpt = userRepository.findByUsernameAndPassword(
                req.getUsername(), req.getPassword());

        if (userOpt.isEmpty()) {
            response.put("message", "Invalid username or password");
            return ResponseEntity.status(401).body(response);
        }

        User user = userOpt.get();
        response.put("message", "Login successful");
        response.put("userId", user.getId());
        response.put("username", user.getUsername());
        return ResponseEntity.ok(response);
    }

    // ─── Get Profile ──────────────────────────────────────────────────────────
    @GetMapping("/profile/{userId}")
    public ResponseEntity<Map<String, Object>> getProfile(@PathVariable Long userId) {
        Map<String, Object> response = new HashMap<>();

        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            response.put("message", "User not found");
            return ResponseEntity.status(404).body(response);
        }

        User user = userOpt.get();
        response.put("id", user.getId());
        response.put("username", user.getUsername());
        response.put("email", user.getEmail());
        return ResponseEntity.ok(response);
    }
}
