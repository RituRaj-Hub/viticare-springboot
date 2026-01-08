package com.viticare.controller;

import com.viticare.dto.request.PaymentVerificationRequest;
import com.viticare.dto.response.ApiResponse;
import com.viticare.dto.response.PaymentOrderResponse;
import com.viticare.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class PaymentController {
    
    private final PaymentService paymentService;
    
    @PostMapping("/create-order")
    public ResponseEntity<ApiResponse<PaymentOrderResponse>> createOrder(@RequestBody java.util.Map<String, Long> request) {
        Long bookingId = request.get("bookingId");
        PaymentOrderResponse response = paymentService.createOrder(bookingId);
        return ResponseEntity.ok(ApiResponse.success("Order created successfully", response));
    }
    
    @PostMapping("/verify")
    public ResponseEntity<ApiResponse<PaymentOrderResponse>> verifyPayment(
            @Valid @RequestBody PaymentVerificationRequest request) {
        PaymentOrderResponse response = paymentService.verifyPayment(
            request.getBookingId(),
            request.getRazorpayOrderId(),
            request.getRazorpayPaymentId(),
            request.getRazorpaySignature()
        );
        return ResponseEntity.ok(ApiResponse.success("Payment verified successfully", response));
    }
}
