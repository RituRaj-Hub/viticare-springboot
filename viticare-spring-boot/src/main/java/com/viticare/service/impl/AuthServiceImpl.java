package com.viticare.service.impl;

import com.viticare.config.JwtUtil;
import com.viticare.dto.request.LoginRequest;
import com.viticare.dto.request.RegisterRequest;
import com.viticare.dto.response.AuthResponse;
import com.viticare.entity.User;
import com.viticare.exception.BadRequestException;
import com.viticare.repository.UserRepository;
import com.viticare.service.AuthService;
import com.viticare.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final EmailService emailService;
    
    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("User already exists with this email");
        }
        
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail().toLowerCase());
        user.setPhone(request.getPhone());
        user.setCity(request.getCity());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole() != null ? 
            User.Role.valueOf(request.getRole().toUpperCase()) : User.Role.CLIENT);
        
        user = userRepository.save(user);
        
        String token = jwtUtil.generateToken(user.getId());
        
        try {
            emailService.sendRegistrationEmail(user);
            emailService.sendNewUserNotification(user);
        } catch (Exception e) {
            System.err.println("Error sending registration emails: " + e.getMessage());
        }
        
        return AuthResponse.builder()
            .success(true)
            .token(token)
            .user(AuthResponse.UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .build())
            .build();
    }
    
    @Override
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findUserWithPasswordByEmail(request.getEmail().toLowerCase())
            .orElseThrow(() -> new BadRequestException("Invalid email or password"));
        
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadRequestException("Invalid email or password");
        }
        
        String token = jwtUtil.generateToken(user.getId());
        
        return AuthResponse.builder()
            .success(true)
            .token(token)
            .user(AuthResponse.UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .build())
            .build();
    }
}

