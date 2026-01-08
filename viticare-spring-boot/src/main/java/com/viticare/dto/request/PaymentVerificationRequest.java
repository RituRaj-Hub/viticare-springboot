package com.viticare.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentVerificationRequest {
    
    @NotNull(message = "Booking ID is required")
    private Long bookingId;
    
    private String razorpayOrderId;
    private String razorpayPaymentId;
    private String razorpaySignature;
}

