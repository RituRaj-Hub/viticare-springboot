package com.viticare.service;

import com.viticare.dto.request.CreateSlotRequest;
import com.viticare.dto.request.UpdateSlotRequest;
import com.viticare.dto.response.SlotResponse;

import java.time.LocalDate;
import java.util.List;

public interface SlotService {
    SlotResponse createSlot(Long mentorId, CreateSlotRequest request);
    List<SlotResponse> getAvailableSlots(LocalDate date);
    SlotResponse getSlotById(Long id);
    List<SlotResponse> getMentorSlots(Long mentorId);
    List<SlotResponse> getAllSlots();
    SlotResponse updateSlot(Long id, Long currentUserId, UpdateSlotRequest request);
    void deleteSlot(Long id);
}
