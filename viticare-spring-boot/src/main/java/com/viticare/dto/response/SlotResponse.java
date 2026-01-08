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
public class SlotResponse {
    
    private Long id;
    private LocalDate date;
    private String time;
    private Integer limit;
    private Integer bookedCount;
    private Integer availableSeats;
    private MentorInfo mentor;
    private String sessionType;
    private String venue;
    private String meetingLink;
    private Boolean isActive;
    private LocalDateTime createdAt;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class MentorInfo {
        private Long id;
        private String name;
        private String email;
    }
}

