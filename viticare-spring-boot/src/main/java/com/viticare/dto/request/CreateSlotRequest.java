package com.viticare.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateSlotRequest {
    
    @NotNull(message = "Date is required")
    private LocalDate date;
    
    @NotNull(message = "Time is required")
    private String time;
    
    @NotNull(message = "Limit is required")
    private Integer limit;
    
    @NotNull(message = "Session type is required")
    private String sessionType;
    
    private String venue;
    private String meetingLink;
    private Boolean isActive;
    private Long mentorId;
}

