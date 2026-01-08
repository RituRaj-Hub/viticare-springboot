package com.viticare.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateBookingRequest {
    
    private LocalDate date;
    private String time;
    private String sessionType;
    private String venue;
    private String meetingLink;
    private String paymentStatus;
    private Double amount;
}

