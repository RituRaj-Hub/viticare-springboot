package com.viticare.service.impl;

import com.viticare.entity.Booking;
import com.viticare.entity.Slot;
import com.viticare.entity.User;
import com.viticare.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {
    
    private final JavaMailSender mailSender;
    
    @Override
    public void sendRegistrationEmail(User user) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(user.getEmail());
        message.setSubject("Welcome to VitiCare");
        message.setText("Dear " + user.getName() + ",\n\n" +
            "Thank you for registering with VitiCare. We're here to support you on your healing journey.\n\n" +
            "Best regards,\nVitiCare Team");
        mailSender.send(message);
    }
    
    @Override
    public void sendNewUserNotification(User user) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo("admin@viticare.com");
        message.setSubject("New User Registration");
        message.setText("A new user has registered:\n\n" +
            "Name: " + user.getName() + "\n" +
            "Email: " + user.getEmail() + "\n" +
            "Role: " + user.getRole());
        mailSender.send(message);
    }
    
    @Override
    public void sendClientEmail(Booking booking, User user) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(user.getEmail());
        message.setSubject("Booking Confirmation - VitiCare");
        message.setText("Dear " + user.getName() + ",\n\n" +
            "Your booking has been confirmed.\n\n" +
            "Date: " + booking.getDate() + "\n" +
            "Time: " + booking.getTime() + "\n" +
            "Session Type: " + booking.getSessionType() + "\n\n" +
            "Thank you for choosing VitiCare!");
        mailSender.send(message);
    }
    
    @Override
    public void sendMentorEmail(Booking booking, User user, Slot slot) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(booking.getMentor().getEmail());
        message.setSubject("New Booking - VitiCare");
        message.setText("You have a new booking:\n\n" +
            "Client: " + user.getName() + "\n" +
            "Email: " + user.getEmail() + "\n" +
            "Date: " + booking.getDate() + "\n" +
            "Time: " + booking.getTime());
        mailSender.send(message);
    }
    
    @Override
    public void sendAdminEmail(Booking booking, User user, Slot slot) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo("admin@viticare.com");
        message.setSubject("New Booking - VitiCare");
        message.setText("New booking details:\n\n" +
            "Client: " + user.getName() + "\n" +
            "Amount: ₹" + booking.getAmount() + "\n" +
            "Payment Status: " + booking.getPaymentStatus());
        mailSender.send(message);
    }
}

