package com.viticare.service.impl;

import com.viticare.dto.request.CreateUserRequest;
import com.viticare.dto.request.UpdateUserRequest;
import com.viticare.dto.response.UserResponse;
import com.viticare.dto.response.UserStatsResponse;
import com.viticare.entity.User;
import com.viticare.exception.BadRequestException;
import com.viticare.exception.ResourceNotFoundException;
import com.viticare.repository.BookingRepository;
import com.viticare.repository.UserRepository;
import com.viticare.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    
    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    private final PasswordEncoder passwordEncoder;
    
    @Override
    public List<UserResponse> getAllUsers() {
        List<User> users = userRepository.findAll();
        return users.stream()
            .map(this::mapToUserResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    public UserStatsResponse getUserStats() {
        Long totalUsers = userRepository.count();
        Long totalClients = userRepository.countByRole(User.Role.CLIENT);
        Long totalMentors = userRepository.countByRole(User.Role.MENTOR);
        Long totalBookings = bookingRepository.countAllBookings();
        Double totalRevenue = bookingRepository.calculateTotalRevenue();
        
        return UserStatsResponse.builder()
            .totalUsers(totalUsers)
            .totalClients(totalClients)
            .totalMentors(totalMentors)
            .totalBookings(totalBookings)
            .totalRevenue(totalRevenue != null ? totalRevenue : 0.0)
            .build();
    }
    
    @Override
    @Transactional
    public UserResponse createUser(CreateUserRequest request) {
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
        return mapToUserResponse(user);
    }
    
    @Override
    @Transactional
    public UserResponse updateUser(Long id, UpdateUserRequest request) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("User", id));
        
        if (request.getName() != null) user.setName(request.getName());
        if (request.getEmail() != null) user.setEmail(request.getEmail().toLowerCase());
        if (request.getPhone() != null) user.setPhone(request.getPhone());
        if (request.getCity() != null) user.setCity(request.getCity());
        if (request.getRole() != null) user.setRole(User.Role.valueOf(request.getRole().toUpperCase()));
        if (request.getPassword() != null && !request.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        
        user = userRepository.save(user);
        return mapToUserResponse(user);
    }
    
    @Override
    @Transactional
    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("User", id));
        
        if (user.getRole() == User.Role.ADMIN) {
            throw new BadRequestException("Cannot delete admin user");
        }
        
        if (!bookingRepository.findByUserOrderByCreatedAtDesc(user).isEmpty()) {
            throw new BadRequestException("Cannot delete user with existing bookings");
        }
        
        userRepository.deleteById(id);
    }
    
    @Override
    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("User", id));
        return mapToUserResponse(user);
    }
    
    private UserResponse mapToUserResponse(User user) {
        return UserResponse.builder()
            .id(user.getId())
            .name(user.getName())
            .email(user.getEmail())
            .phone(user.getPhone())
            .city(user.getCity())
            .role(user.getRole().name())
            .createdAt(user.getCreatedAt())
            .build();
    }
}

