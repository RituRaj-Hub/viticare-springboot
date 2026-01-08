package com.viticare.service.impl;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.viticare.dto.response.PaymentOrderResponse;
import com.viticare.entity.Booking;
import com.viticare.exception.BadRequestException;
import com.viticare.exception.ResourceNotFoundException;
import com.viticare.repository.BookingRepository;
import com.viticare.service.BookingService;
import com.viticare.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {
    
    private final BookingRepository bookingRepository;
    private final BookingService bookingService;
    
    @Value("${razorpay.key.id:}")
    private String razorpayKeyId;
    
    @Value("${razorpay.key.secret:}")
    private String razorpayKeySecret;
    
    private boolean isDemoMode() {
        return razorpayKeyId == null || razorpayKeyId.isEmpty() || 
               razorpayKeySecret == null || razorpayKeySecret.isEmpty();
    }
    
    @Override
    public PaymentOrderResponse createOrder(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new ResourceNotFoundException("Booking", bookingId));
        
        if (booking.getPaymentStatus() == com.viticare.entity.Booking.PaymentStatus.COMPLETED) {
            throw new BadRequestException("Payment already completed");
        }
        
        if (isDemoMode()) {
            String demoOrderId = "demo_order_" + bookingId + "_" + System.currentTimeMillis();
            booking.setRazorpayOrderId(demoOrderId);
            bookingRepository.save(booking);
            
            return PaymentOrderResponse.builder()
                .success(true)
                .demo(true)
                .order(PaymentOrderResponse.OrderInfo.builder()
                    .id(demoOrderId)
                    .amount((long) (booking.getAmount() * 100))
                    .currency("INR")
                    .key("demo_key")
                    .build())
                .build();
        }
        
        try {
            RazorpayClient razorpay = new RazorpayClient(razorpayKeyId, razorpayKeySecret);
            
            JSONObject options = new JSONObject();
            options.put("amount", booking.getAmount() * 100);
            options.put("currency", "INR");
            options.put("receipt", "booking_" + bookingId);
            JSONObject notes = new JSONObject();
            notes.put("bookingId", bookingId.toString());
            notes.put("userId", booking.getUser().getId().toString());
            options.put("notes", notes);
            
            Order order = razorpay.orders.create(options);
            
            booking.setRazorpayOrderId(order.get("id").toString());
            bookingRepository.save(booking);
            
            return PaymentOrderResponse.builder()
                .success(true)
                .demo(false)
                .order(PaymentOrderResponse.OrderInfo.builder()
                    .id(order.get("id").toString())
                    .amount(Long.parseLong(order.get("amount").toString()))
                    .currency(order.get("currency").toString())
                    .key(razorpayKeyId)
                    .build())
                .build();
        } catch (RazorpayException e) {
            throw new BadRequestException("Failed to create payment order: " + e.getMessage());
        }
    }
    
    @Override
    public PaymentOrderResponse verifyPayment(Long bookingId, String razorpayOrderId, 
                                             String razorpayPaymentId, String razorpaySignature) {
        // Verify booking exists
        bookingRepository.findById(bookingId)
            .orElseThrow(() -> new ResourceNotFoundException("Booking", bookingId));
        
        if (isDemoMode() || (razorpayOrderId != null && razorpayOrderId.startsWith("demo_order_"))) {
            bookingService.confirmPayment(bookingId, razorpayOrderId, razorpayPaymentId, 
                razorpayPaymentId != null ? razorpayPaymentId : "demo_payment_" + System.currentTimeMillis());
            
            return PaymentOrderResponse.builder()
                .success(true)
                .demo(true)
                .order(null)
                .build();
        }
        
        try {
            String message = razorpayOrderId + "|" + razorpayPaymentId;
            Mac mac = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretKeySpec = new SecretKeySpec(razorpayKeySecret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
            mac.init(secretKeySpec);
            byte[] hash = mac.doFinal(message.getBytes(StandardCharsets.UTF_8));
            String generatedSignature = bytesToHex(hash);
            
            if (!generatedSignature.equals(razorpaySignature)) {
                throw new BadRequestException("Payment verification failed");
            }
            
            bookingService.confirmPayment(bookingId, razorpayOrderId, razorpayPaymentId, razorpayPaymentId);
            
            return PaymentOrderResponse.builder()
                .success(true)
                .demo(false)
                .order(null)
                .build();
        } catch (Exception e) {
            throw new BadRequestException("Payment verification failed: " + e.getMessage());
        }
    }
    
    private String bytesToHex(byte[] bytes) {
        StringBuilder result = new StringBuilder();
        for (byte b : bytes) {
            result.append(String.format("%02x", b));
        }
        return result.toString();
    }
}

