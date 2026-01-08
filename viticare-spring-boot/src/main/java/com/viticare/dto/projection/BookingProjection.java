package com.viticare.dto.projection;

import java.time.LocalDate;
import java.time.LocalDateTime;

public interface BookingProjection {
    Long getId();
    Long getUserId();
    String getUserName();
    String getUserEmail();
    String getUserPhone();
    String getUserCity();
    Long getSlotId();
    LocalDate getSlotDate();
    String getSlotTime();
    Integer getSlotLimit();
    Integer getSlotBookedCount();
    Long getMentorId();
    String getMentorName();
    String getMentorEmail();
    LocalDate getDate();
    String getTime();
    String getSessionType();
    String getVenue();
    String getMeetingLink();
    String getPaymentStatus();
    String getPaymentId();
    Double getAmount();
    String getRazorpayOrderId();
    String getRazorpayPaymentId();
    LocalDateTime getCreatedAt();
}

