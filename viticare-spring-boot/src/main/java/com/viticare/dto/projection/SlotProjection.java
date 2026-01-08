package com.viticare.dto.projection;

import java.time.LocalDate;
import java.time.LocalDateTime;

public interface SlotProjection {
    Long getId();
    LocalDate getDate();
    String getTime();
    Integer getLimit();
    Integer getBookedCount();
    Long getMentorId();
    String getMentorName();
    String getMentorEmail();
    String getSessionType();
    String getVenue();
    String getMeetingLink();
    Boolean getIsActive();
    LocalDateTime getCreatedAt();
}

