package com.viticare.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateSlotRequest {
    
    private LocalDate date;
    private String time;
    private Integer limit;
    private String sessionType;
    private String venue;
    private String meetingLink;
    private Boolean isActive;
    private Long mentorId;
}

