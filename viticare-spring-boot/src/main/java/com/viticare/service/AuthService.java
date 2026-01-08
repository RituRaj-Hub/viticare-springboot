package com.viticare.service;

import com.viticare.dto.request.LoginRequest;
import com.viticare.dto.request.RegisterRequest;
import com.viticare.dto.response.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}

