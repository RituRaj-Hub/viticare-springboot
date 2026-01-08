package com.viticare.controller;

import com.viticare.dto.request.CreateSlotRequest;
import com.viticare.dto.request.UpdateSlotRequest;
import com.viticare.dto.response.ApiResponse;
import com.viticare.dto.response.SlotResponse;
import com.viticare.entity.User;
import com.viticare.service.SlotService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/slots")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class SlotController {
    
    private final SlotService slotService;
    
    @GetMapping("/available")
    public ResponseEntity<ApiResponse<List<SlotResponse>>> getAvailableSlots(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<SlotResponse> slots = slotService.getAvailableSlots(date);
        return ResponseEntity.ok(ApiResponse.success(slots));
    }
    
    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<SlotResponse>>> getAllSlots() {
        List<SlotResponse> slots = slotService.getAllSlots();
        return ResponseEntity.ok(ApiResponse.success(slots));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<SlotResponse>> getSlotById(@PathVariable Long id) {
        SlotResponse slot = slotService.getSlotById(id);
        return ResponseEntity.ok(ApiResponse.success(slot));
    }
    
    @GetMapping("/mentor/my-slots")
    @PreAuthorize("hasRole('MENTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<SlotResponse>>> getMentorSlots(@AuthenticationPrincipal User user) {
        List<SlotResponse> slots = slotService.getMentorSlots(user.getId());
        return ResponseEntity.ok(ApiResponse.success(slots));
    }
    
    @PostMapping
    @PreAuthorize("hasRole('MENTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<SlotResponse>> createSlot(
            @Valid @RequestBody CreateSlotRequest request,
            @AuthenticationPrincipal User user) {
        SlotResponse slot = slotService.createSlot(user.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("Slot created successfully", slot));
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('MENTOR') or hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<SlotResponse>> updateSlot(
            @PathVariable Long id,
            @Valid @RequestBody UpdateSlotRequest request,
            @AuthenticationPrincipal User user) {
        SlotResponse slot = slotService.updateSlot(id, user.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("Slot updated successfully", slot));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Object>> deleteSlot(@PathVariable Long id) {
        slotService.deleteSlot(id);
        return ResponseEntity.ok(ApiResponse.success("Slot deleted successfully", null));
    }
}
