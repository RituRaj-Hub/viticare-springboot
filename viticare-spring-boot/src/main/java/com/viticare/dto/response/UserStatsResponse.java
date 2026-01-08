package com.viticare.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserStatsResponse {
    
    private Long totalUsers;
    private Long totalClients;
    private Long totalMentors;
    private Long totalBookings;
    private Double totalRevenue;
}

