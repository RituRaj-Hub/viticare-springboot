package com.viticare.service.impl;

import com.viticare.dto.projection.BookingProjection;
import com.viticare.dto.request.CreateBookingRequest;
import com.viticare.dto.request.UpdateBookingRequest;
import com.viticare.dto.response.BookingResponse;
import com.viticare.entity.Booking;
import com.viticare.entity.Slot;
import com.viticare.entity.User;
import com.viticare.exception.BadRequestException;
import com.viticare.exception.ResourceNotFoundException;
import com.viticare.repository.BookingRepository;
import com.viticare.repository.SlotRepository;
import com.viticare.repository.UserRepository;
import com.viticare.service.BookingService;
import com.viticare.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {
    
    private final BookingRepository bookingRepository;
    private final SlotRepository slotRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;
    
    @Override
    @Transactional
    public BookingResponse createBooking(Long userId, CreateBookingRequest request) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User", userId));
        
        Slot slot = slotRepository.findById(request.getSlotId())
            .orElseThrow(() -> new ResourceNotFoundException("Slot", request.getSlotId()));
        
        if (slot.getBookedCount() >= slot.getLimit()) {
            throw new BadRequestException("Slot is full");
        }
        
        if (bookingRepository.findByUserIdAndSlotId(userId, request.getSlotId()).isPresent()) {
            throw new BadRequestException("You have already booked this slot");
        }
        
        Booking booking = new Booking();
        booking.setUser(user);
        booking.setSlot(slot);
        booking.setMentor(slot.getMentor());
        booking.setDate(slot.getDate());
        booking.setTime(slot.getTime());
        booking.setSessionType(Booking.SessionType.valueOf(request.getSessionType().toUpperCase()));
        booking.setVenue(request.getSessionType().equals("offline") ? request.getVenue() : "");
        booking.setMeetingLink(request.getSessionType().equals("online") ? request.getMeetingLink() : "");
        booking.setPaymentStatus(Booking.PaymentStatus.PENDING);
        booking.setAmount(99.0);
        
        booking = bookingRepository.save(booking);
        return mapToBookingResponse(booking);
    }
    
    @Override
    @Transactional
    public BookingResponse confirmPayment(Long bookingId, String razorpayOrderId, String razorpayPaymentId, String paymentId) {
        Booking booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new ResourceNotFoundException("Booking", bookingId));
        
        booking.setPaymentStatus(Booking.PaymentStatus.COMPLETED);
        booking.setRazorpayOrderId(razorpayOrderId);
        booking.setRazorpayPaymentId(razorpayPaymentId);
        booking.setPaymentId(paymentId);
        
        Slot slot = booking.getSlot();
        slot.setBookedCount(slot.getBookedCount() + 1);
        slotRepository.save(slot);
        
        booking = bookingRepository.save(booking);
        
        try {
            emailService.sendClientEmail(booking, booking.getUser());
            emailService.sendMentorEmail(booking, booking.getUser(), slot);
            emailService.sendAdminEmail(booking, booking.getUser(), slot);
        } catch (Exception e) {
            System.err.println("Error sending emails: " + e.getMessage());
        }
        
        return mapToBookingResponse(booking);
    }
    
    @Override
    public List<BookingResponse> getUserBookings(Long userId) {
        return bookingRepository.findBookingProjectionsByUserId(userId).stream()
            .map(this::mapProjectionToBookingResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    public List<BookingResponse> getMentorBookings(Long mentorId) {
        return bookingRepository.findBookingProjectionsByMentorId(mentorId).stream()
            .map(this::mapProjectionToBookingResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAllBookingProjections().stream()
            .map(this::mapProjectionToBookingResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    @Transactional
    public BookingResponse updateBooking(Long id, UpdateBookingRequest request) {
        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Booking", id));
        
        if (request.getDate() != null) booking.setDate(request.getDate());
        if (request.getTime() != null) booking.setTime(request.getTime());
        if (request.getSessionType() != null) {
            booking.setSessionType(Booking.SessionType.valueOf(request.getSessionType().toUpperCase()));
        }
        if (request.getVenue() != null) booking.setVenue(request.getVenue());
        if (request.getMeetingLink() != null) booking.setMeetingLink(request.getMeetingLink());
        if (request.getPaymentStatus() != null) {
            booking.setPaymentStatus(Booking.PaymentStatus.valueOf(request.getPaymentStatus().toUpperCase()));
        }
        if (request.getAmount() != null) booking.setAmount(request.getAmount());
        
        booking = bookingRepository.save(booking);
        return mapToBookingResponse(booking);
    }
    
    @Override
    @Transactional
    public void deleteBooking(Long id) {
        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Booking", id));
        
        if (booking.getPaymentStatus() == Booking.PaymentStatus.COMPLETED) {
            throw new BadRequestException("Cannot delete completed booking");
        }
        
        if (booking.getPaymentStatus() == Booking.PaymentStatus.COMPLETED) {
            Slot slot = booking.getSlot();
            if (slot.getBookedCount() > 0) {
                slot.setBookedCount(slot.getBookedCount() - 1);
                slotRepository.save(slot);
            }
        }
        
        bookingRepository.deleteById(id);
    }
    
    @Override
    public BookingResponse getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Booking", id));
        return mapToBookingResponse(booking);
    }
    
    private BookingResponse mapToBookingResponse(Booking booking) {
        return BookingResponse.builder()
            .id(booking.getId())
            .user(BookingResponse.UserInfo.builder()
                .id(booking.getUser().getId())
                .name(booking.getUser().getName())
                .email(booking.getUser().getEmail())
                .phone(booking.getUser().getPhone())
                .city(booking.getUser().getCity())
                .build())
            .slot(BookingResponse.SlotInfo.builder()
                .id(booking.getSlot().getId())
                .date(booking.getSlot().getDate())
                .time(booking.getSlot().getTime())
                .limit(booking.getSlot().getLimit())
                .bookedCount(booking.getSlot().getBookedCount())
                .build())
            .mentor(BookingResponse.UserInfo.builder()
                .id(booking.getMentor().getId())
                .name(booking.getMentor().getName())
                .email(booking.getMentor().getEmail())
                .build())
            .date(booking.getDate())
            .time(booking.getTime())
            .sessionType(booking.getSessionType().name())
            .venue(booking.getVenue())
            .meetingLink(booking.getMeetingLink())
            .paymentStatus(booking.getPaymentStatus().name())
            .paymentId(booking.getPaymentId())
            .amount(booking.getAmount())
            .razorpayOrderId(booking.getRazorpayOrderId())
            .razorpayPaymentId(booking.getRazorpayPaymentId())
            .createdAt(booking.getCreatedAt())
            .build();
    }
    
    private BookingResponse mapProjectionToBookingResponse(BookingProjection projection) {
        return BookingResponse.builder()
            .id(projection.getId())
            .user(BookingResponse.UserInfo.builder()
                .id(projection.getUserId())
                .name(projection.getUserName())
                .email(projection.getUserEmail())
                .phone(projection.getUserPhone())
                .city(projection.getUserCity())
                .build())
            .slot(BookingResponse.SlotInfo.builder()
                .id(projection.getSlotId())
                .date(projection.getSlotDate())
                .time(projection.getSlotTime())
                .limit(projection.getSlotLimit())
                .bookedCount(projection.getSlotBookedCount())
                .build())
            .mentor(BookingResponse.UserInfo.builder()
                .id(projection.getMentorId())
                .name(projection.getMentorName())
                .email(projection.getMentorEmail())
                .build())
            .date(projection.getDate())
            .time(projection.getTime())
            .sessionType(projection.getSessionType())
            .venue(projection.getVenue())
            .meetingLink(projection.getMeetingLink())
            .paymentStatus(projection.getPaymentStatus())
            .paymentId(projection.getPaymentId())
            .amount(projection.getAmount())
            .razorpayOrderId(projection.getRazorpayOrderId())
            .razorpayPaymentId(projection.getRazorpayPaymentId())
            .createdAt(projection.getCreatedAt())
            .build();
    }
}

