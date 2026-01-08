package com.viticare.controller;

import com.viticare.dto.request.CreateBookingRequest;
import com.viticare.dto.request.PaymentVerificationRequest;
import com.viticare.dto.request.UpdateBookingRequest;
import com.viticare.dto.response.ApiResponse;
import com.viticare.dto.response.BookingResponse;
import com.viticare.entity.User;
import com.viticare.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {
    
    private final BookingService bookingService;
    
    @PostMapping
    @PreAuthorize("hasRole('CLIENT') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<BookingResponse>> createBooking(
            @Valid @RequestBody CreateBookingRequest request,
            @AuthenticationPrincipal User user) {
        BookingResponse booking = bookingService.createBooking(user.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("Booking created successfully", booking));
    }
    
    @PostMapping("/confirm-payment")
    @PreAuthorize("hasRole('CLIENT') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<BookingResponse>> confirmPayment(
            @Valid @RequestBody PaymentVerificationRequest request) {
        BookingResponse booking = bookingService.confirmPayment(
            request.getBookingId(),
            request.getRazorpayOrderId(),
            request.getRazorpayPaymentId(),
            request.getRazorpayPaymentId()
        );
        return ResponseEntity.ok(ApiResponse.success("Payment confirmed successfully", booking));
    }
    
    @GetMapping("/my-bookings")
    @PreAuthorize("hasRole('CLIENT') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getUserBookings(@AuthenticationPrincipal User user) {
        List<BookingResponse> bookings = bookingService.getUserBookings(user.getId());
        return ResponseEntity.ok(ApiResponse.success(bookings));
    }
    
    @GetMapping("/mentor-bookings")
    @PreAuthorize("hasRole('MENTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getMentorBookings(@AuthenticationPrincipal User user) {
        List<BookingResponse> bookings = bookingService.getMentorBookings(user.getId());
        return ResponseEntity.ok(ApiResponse.success(bookings));
    }
    
    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getAllBookings() {
        List<BookingResponse> bookings = bookingService.getAllBookings();
        return ResponseEntity.ok(ApiResponse.success(bookings));
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<BookingResponse>> updateBooking(
            @PathVariable Long id,
            @Valid @RequestBody UpdateBookingRequest request) {
        BookingResponse booking = bookingService.updateBooking(id, request);
        return ResponseEntity.ok(ApiResponse.success("Booking updated successfully", booking));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Object>> deleteBooking(@PathVariable Long id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.ok(ApiResponse.success("Booking deleted successfully", null));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BookingResponse>> getBookingById(@PathVariable Long id) {
        BookingResponse booking = bookingService.getBookingById(id);
        return ResponseEntity.ok(ApiResponse.success(booking));
    }
}
