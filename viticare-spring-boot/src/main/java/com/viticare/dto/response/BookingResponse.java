package com.viticare.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingResponse {
    
    private Long id;
    private UserInfo user;
    private SlotInfo slot;
    private UserInfo mentor;
    private LocalDate date;
    private String time;
    private String sessionType;
    private String venue;
    private String meetingLink;
    private String paymentStatus;
    private String paymentId;
    private Double amount;
    private String razorpayOrderId;
    private String razorpayPaymentId;
    private LocalDateTime createdAt;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class UserInfo {
        private Long id;
        private String name;
        private String email;
        private String phone;
        private String city;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SlotInfo {
        private Long id;
        private LocalDate date;
        private String time;
        private Integer limit;
        private Integer bookedCount;
    }
}

