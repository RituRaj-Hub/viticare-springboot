package com.viticare.service;

import com.viticare.dto.request.CreateBookingRequest;
import com.viticare.dto.request.UpdateBookingRequest;
import com.viticare.dto.response.BookingResponse;

import java.util.List;

public interface BookingService {
    BookingResponse createBooking(Long userId, CreateBookingRequest request);
    BookingResponse confirmPayment(Long bookingId, String razorpayOrderId, String razorpayPaymentId, String paymentId);
    List<BookingResponse> getUserBookings(Long userId);
    List<BookingResponse> getMentorBookings(Long mentorId);
    List<BookingResponse> getAllBookings();
    BookingResponse updateBooking(Long id, UpdateBookingRequest request);
    void deleteBooking(Long id);
    BookingResponse getBookingById(Long id);
}
