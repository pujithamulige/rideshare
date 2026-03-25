package com.rideshare.rideshare_backend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.rideshare.rideshare_backend.model.Customer;
import com.rideshare.rideshare_backend.security.JwtUtil;
import com.rideshare.rideshare_backend.service.CustomerService;

@RestController
public class AuthController {

    @Autowired
    private CustomerService customerService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody Customer customer) {
        try {
            Customer saved = customerService.saveCustomer(customer);
            if (saved != null) {
                return ResponseEntity.ok(Map.of("success", true, "message", "Signup successful"));
            }
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Signup failed"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Customer customer) {
        Customer found = customerService.login(customer.getEmailId(), customer.getPassword());
        if (found != null) {
            String token = jwtUtil.generateToken(found.getEmailId());
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("token", token);
            response.put("customer", found);
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.status(401).body(Map.of("success", false, "message", "Invalid email or password"));
    }
}