package com.viticare.service;

import com.viticare.dto.response.PaymentOrderResponse;

public interface PaymentService {
    PaymentOrderResponse createOrder(Long bookingId);
    PaymentOrderResponse verifyPayment(Long bookingId, String razorpayOrderId, String razorpayPaymentId, String razorpaySignature);
}
