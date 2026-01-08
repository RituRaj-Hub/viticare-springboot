package com.viticare.service;

import com.viticare.dto.request.CreateUserRequest;
import com.viticare.dto.request.UpdateUserRequest;
import com.viticare.dto.response.UserResponse;
import com.viticare.dto.response.UserStatsResponse;

import java.util.List;

public interface UserService {
    List<UserResponse> getAllUsers();
    UserStatsResponse getUserStats();
    UserResponse createUser(CreateUserRequest request);
    UserResponse updateUser(Long id, UpdateUserRequest request);
    void deleteUser(Long id);
    UserResponse getUserById(Long id);
}
