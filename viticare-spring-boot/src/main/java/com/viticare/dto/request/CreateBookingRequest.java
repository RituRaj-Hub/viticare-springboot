package com.viticare.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateBookingRequest {
    
    @NotNull(message = "Slot ID is required")
    private Long slotId;
    
    @NotBlank(message = "Session type is required")
    private String sessionType;
    
    private String venue;
    
    private String meetingLink;
}

