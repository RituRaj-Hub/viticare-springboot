package com.viticare.dto.projection;

public interface UserStatsProjection {
    Long getTotalUsers();
    Long getTotalClients();
    Long getTotalMentors();
    Long getTotalBookings();
    Double getTotalRevenue();
}

