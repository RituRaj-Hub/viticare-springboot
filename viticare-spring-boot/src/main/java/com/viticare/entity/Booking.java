package com.viticare.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Booking {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "slot_id", nullable = false)
    private Slot slot;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mentor_id", nullable = false)
    private User mentor;
    
    @Column(nullable = false)
    private LocalDate date;
    
    @Column(nullable = false)
    private String time;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SessionType sessionType;
    
    @Column(length = 500)
    private String venue;
    
    @Column(length = 500)
    private String meetingLink;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentStatus paymentStatus = PaymentStatus.PENDING;
    
    @Column(length = 100)
    private String paymentId;
    
    @Column(nullable = false)
    private Double amount = 99.0;
    
    @Column(length = 100)
    private String razorpayOrderId;
    
    @Column(length = 100)
    private String razorpayPaymentId;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    public enum SessionType {
        ONLINE, OFFLINE
    }
    
    public enum PaymentStatus {
        PENDING, COMPLETED, FAILED
    }
}

