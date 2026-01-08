package com.viticare.service;

import com.viticare.entity.Booking;
import com.viticare.entity.Slot;
import com.viticare.entity.User;

public interface EmailService {
    void sendRegistrationEmail(User user);
    void sendNewUserNotification(User user);
    void sendClientEmail(Booking booking, User user);
    void sendMentorEmail(Booking booking, User user, Slot slot);
    void sendAdminEmail(Booking booking, User user, Slot slot);
}
