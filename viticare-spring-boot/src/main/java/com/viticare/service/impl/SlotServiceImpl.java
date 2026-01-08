package com.viticare.service.impl;

import com.viticare.dto.projection.SlotProjection;
import com.viticare.dto.request.CreateSlotRequest;
import com.viticare.dto.request.UpdateSlotRequest;
import com.viticare.dto.response.SlotResponse;
import com.viticare.entity.Booking;
import com.viticare.entity.Slot;
import com.viticare.entity.User;
import com.viticare.exception.BadRequestException;
import com.viticare.exception.ResourceNotFoundException;
import com.viticare.repository.BookingRepository;
import com.viticare.repository.SlotRepository;
import com.viticare.repository.UserRepository;
import com.viticare.service.SlotService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SlotServiceImpl implements SlotService {
    
    private final SlotRepository slotRepository;
    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    
    @Override
    @Transactional
    public SlotResponse createSlot(Long mentorId, CreateSlotRequest request) {
        User mentor = userRepository.findById(
            request.getMentorId() != null ? request.getMentorId() : mentorId)
            .orElseThrow(() -> new ResourceNotFoundException("Mentor", 
                request.getMentorId() != null ? request.getMentorId() : mentorId));
        
        Slot slot = new Slot();
        slot.setDate(request.getDate());
        slot.setTime(request.getTime());
        slot.setLimit(request.getLimit() != null ? request.getLimit() : 15);
        slot.setSessionType(Slot.SessionType.valueOf(request.getSessionType().toUpperCase()));
        slot.setVenue(request.getVenue());
        slot.setMeetingLink(request.getMeetingLink());
        slot.setIsActive(request.getIsActive() != null ? request.getIsActive() : true);
        slot.setMentor(mentor);
        
        slot = slotRepository.save(slot);
        return mapToSlotResponse(slot);
    }
    
    @Override
    public List<SlotResponse> getAvailableSlots(LocalDate date) {
        List<SlotProjection> projections;
        if (date != null) {
            projections = slotRepository.findAvailableSlotProjectionsByDate(date);
        } else {
            projections = slotRepository.findAvailableSlotProjections(LocalDate.now());
        }
        
        return projections.stream()
            .map(this::mapProjectionToSlotResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    public SlotResponse getSlotById(Long id) {
        SlotProjection projection = slotRepository.findSlotProjectionById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Slot", id));
        return mapProjectionToSlotResponse(projection);
    }
    
    @Override
    public List<SlotResponse> getMentorSlots(Long mentorId) {
        return slotRepository.findSlotProjectionsByMentorId(mentorId).stream()
            .map(this::mapProjectionToSlotResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    public List<SlotResponse> getAllSlots() {
        return slotRepository.findAllSlotProjections().stream()
            .map(this::mapProjectionToSlotResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    @Transactional
    public SlotResponse updateSlot(Long id, Long currentUserId, UpdateSlotRequest request) {
        Slot slot = slotRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Slot", id));
        
        User currentUser = userRepository.findById(currentUserId)
            .orElseThrow(() -> new ResourceNotFoundException("User", currentUserId));
        
        if (request.getDate() != null) slot.setDate(request.getDate());
        if (request.getTime() != null) slot.setTime(request.getTime());
        if (request.getLimit() != null) slot.setLimit(request.getLimit());
        if (request.getSessionType() != null) {
            slot.setSessionType(Slot.SessionType.valueOf(request.getSessionType().toUpperCase()));
        }
        if (request.getVenue() != null) slot.setVenue(request.getVenue());
        if (request.getMeetingLink() != null) slot.setMeetingLink(request.getMeetingLink());
        if (request.getIsActive() != null) slot.setIsActive(request.getIsActive());
        
        if (currentUser.getRole() == User.Role.ADMIN && request.getMentorId() != null) {
            User mentor = userRepository.findById(request.getMentorId())
                .orElseThrow(() -> new ResourceNotFoundException("Mentor", request.getMentorId()));
            slot.setMentor(mentor);
        }
        
        Slot updatedSlot = slotRepository.save(slot);
        return mapToSlotResponse(updatedSlot);
    }
    
    @Override
    @Transactional
    public void deleteSlot(Long id) {
        // Verify slot exists
        slotRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Slot", id));
        
        List<Booking> bookings = bookingRepository.findBySlotId(id);
        if (!bookings.isEmpty()) {
            throw new BadRequestException("Cannot delete slot with existing bookings");
        }
        
        slotRepository.deleteById(id);
    }
    
    private SlotResponse mapToSlotResponse(Slot slot) {
        return SlotResponse.builder()
            .id(slot.getId())
            .date(slot.getDate())
            .time(slot.getTime())
            .limit(slot.getLimit())
            .bookedCount(slot.getBookedCount())
            .availableSeats(slot.getLimit() - slot.getBookedCount())
            .mentor(SlotResponse.MentorInfo.builder()
                .id(slot.getMentor().getId())
                .name(slot.getMentor().getName())
                .email(slot.getMentor().getEmail())
                .build())
            .sessionType(slot.getSessionType().name())
            .venue(slot.getVenue())
            .meetingLink(slot.getMeetingLink())
            .isActive(slot.getIsActive())
            .createdAt(slot.getCreatedAt())
            .build();
    }
    
    private SlotResponse mapProjectionToSlotResponse(SlotProjection projection) {
        return SlotResponse.builder()
            .id(projection.getId())
            .date(projection.getDate())
            .time(projection.getTime())
            .limit(projection.getLimit())
            .bookedCount(projection.getBookedCount())
            .availableSeats(projection.getLimit() - projection.getBookedCount())
            .mentor(SlotResponse.MentorInfo.builder()
                .id(projection.getMentorId())
                .name(projection.getMentorName())
                .email(projection.getMentorEmail())
                .build())
            .sessionType(projection.getSessionType())
            .venue(projection.getVenue())
            .meetingLink(projection.getMeetingLink())
            .isActive(projection.getIsActive())
            .createdAt(projection.getCreatedAt())
            .build();
    }
}

