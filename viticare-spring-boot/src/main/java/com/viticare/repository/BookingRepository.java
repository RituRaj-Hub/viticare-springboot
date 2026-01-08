package com.viticare.repository;

import com.viticare.entity.Booking;
import com.viticare.entity.User;
import com.viticare.dto.projection.BookingProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    @Query("SELECT b FROM Booking b WHERE b.user = :user ORDER BY b.createdAt DESC")
    List<Booking> findByUserOrderByCreatedAtDesc(@Param("user") User user);
    
    @Query("SELECT b FROM Booking b WHERE b.mentor = :mentor ORDER BY b.createdAt DESC")
    List<Booking> findByMentorOrderByCreatedAtDesc(@Param("mentor") User mentor);
    
    @Query("SELECT b FROM Booking b WHERE b.slot.id = :slotId")
    List<Booking> findBySlotId(@Param("slotId") Long slotId);
    
    @Query("SELECT COUNT(b) FROM Booking b")
    long countAllBookings();
    
    @Query("SELECT b.id as id, b.user.id as userId, b.user.name as userName, " +
           "b.user.email as userEmail, b.user.phone as userPhone, b.user.city as userCity, " +
           "b.slot.id as slotId, b.slot.date as slotDate, b.slot.time as slotTime, " +
           "b.slot.limit as slotLimit, b.slot.bookedCount as slotBookedCount, " +
           "b.mentor.id as mentorId, b.mentor.name as mentorName, b.mentor.email as mentorEmail, " +
           "b.date as date, b.time as time, b.sessionType as sessionType, b.venue as venue, " +
           "b.meetingLink as meetingLink, b.paymentStatus as paymentStatus, b.paymentId as paymentId, " +
           "b.amount as amount, b.razorpayOrderId as razorpayOrderId, " +
           "b.razorpayPaymentId as razorpayPaymentId, b.createdAt as createdAt " +
           "FROM Booking b WHERE b.user.id = :userId ORDER BY b.createdAt DESC")
    List<BookingProjection> findBookingProjectionsByUserId(@Param("userId") Long userId);
    
    @Query("SELECT b.id as id, b.user.id as userId, b.user.name as userName, " +
           "b.user.email as userEmail, b.user.phone as userPhone, b.user.city as userCity, " +
           "b.slot.id as slotId, b.slot.date as slotDate, b.slot.time as slotTime, " +
           "b.slot.limit as slotLimit, b.slot.bookedCount as slotBookedCount, " +
           "b.mentor.id as mentorId, b.mentor.name as mentorName, b.mentor.email as mentorEmail, " +
           "b.date as date, b.time as time, b.sessionType as sessionType, b.venue as venue, " +
           "b.meetingLink as meetingLink, b.paymentStatus as paymentStatus, b.paymentId as paymentId, " +
           "b.amount as amount, b.razorpayOrderId as razorpayOrderId, " +
           "b.razorpayPaymentId as razorpayPaymentId, b.createdAt as createdAt " +
           "FROM Booking b WHERE b.mentor.id = :mentorId ORDER BY b.createdAt DESC")
    List<BookingProjection> findBookingProjectionsByMentorId(@Param("mentorId") Long mentorId);
    
    @Query("SELECT b.id as id, b.user.id as userId, b.user.name as userName, " +
           "b.user.email as userEmail, b.user.phone as userPhone, b.user.city as userCity, " +
           "b.slot.id as slotId, b.slot.date as slotDate, b.slot.time as slotTime, " +
           "b.slot.limit as slotLimit, b.slot.bookedCount as slotBookedCount, " +
           "b.mentor.id as mentorId, b.mentor.name as mentorName, b.mentor.email as mentorEmail, " +
           "b.date as date, b.time as time, b.sessionType as sessionType, b.venue as venue, " +
           "b.meetingLink as meetingLink, b.paymentStatus as paymentStatus, b.paymentId as paymentId, " +
           "b.amount as amount, b.razorpayOrderId as razorpayOrderId, " +
           "b.razorpayPaymentId as razorpayPaymentId, b.createdAt as createdAt " +
           "FROM Booking b ORDER BY b.createdAt DESC")
    List<BookingProjection> findAllBookingProjections();
    
    @Query("SELECT COALESCE(SUM(b.amount), 0.0) FROM Booking b WHERE b.paymentStatus = 'COMPLETED'")
    Double calculateTotalRevenue();
    
    @Query("SELECT b FROM Booking b WHERE b.user.id = :userId AND b.slot.id = :slotId")
    Optional<Booking> findByUserIdAndSlotId(@Param("userId") Long userId, @Param("slotId") Long slotId);
}
