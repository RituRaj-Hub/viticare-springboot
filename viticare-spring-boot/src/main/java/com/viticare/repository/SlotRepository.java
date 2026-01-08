package com.viticare.repository;

import com.viticare.entity.Slot;
import com.viticare.entity.User;
import com.viticare.dto.projection.SlotProjection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SlotRepository extends JpaRepository<Slot, Long> {
    
    @Query("SELECT s FROM Slot s WHERE s.mentor = :mentor ORDER BY s.date ASC, s.time ASC")
    List<Slot> findByMentorOrderByDateAscTimeAsc(@Param("mentor") User mentor);
    
    @Query("SELECT s FROM Slot s WHERE s.isActive = true AND s.date >= :date ORDER BY s.date ASC, s.time ASC")
    List<Slot> findByIsActiveTrueAndDateGreaterThanEqualOrderByDateAscTimeAsc(@Param("date") LocalDate date);
    
    @Query("SELECT s FROM Slot s WHERE s.isActive = true AND s.date = :date ORDER BY s.time ASC")
    List<Slot> findByIsActiveTrueAndDateOrderByTimeAsc(@Param("date") LocalDate date);
    
    @Query("SELECT s.id as id, s.date as date, s.time as time, s.limit as limit, " +
           "s.bookedCount as bookedCount, s.mentor.id as mentorId, s.mentor.name as mentorName, " +
           "s.mentor.email as mentorEmail, s.sessionType as sessionType, s.venue as venue, " +
           "s.meetingLink as meetingLink, s.isActive as isActive, s.createdAt as createdAt " +
           "FROM Slot s WHERE s.isActive = true AND s.date >= :date ORDER BY s.date ASC, s.time ASC")
    List<SlotProjection> findAvailableSlotProjections(@Param("date") LocalDate date);
    
    @Query("SELECT s.id as id, s.date as date, s.time as time, s.limit as limit, " +
           "s.bookedCount as bookedCount, s.mentor.id as mentorId, s.mentor.name as mentorName, " +
           "s.mentor.email as mentorEmail, s.sessionType as sessionType, s.venue as venue, " +
           "s.meetingLink as meetingLink, s.isActive as isActive, s.createdAt as createdAt " +
           "FROM Slot s WHERE s.isActive = true AND s.date = :date ORDER BY s.time ASC")
    List<SlotProjection> findAvailableSlotProjectionsByDate(@Param("date") LocalDate date);
    
    @Query("SELECT s.id as id, s.date as date, s.time as time, s.limit as limit, " +
           "s.bookedCount as bookedCount, s.mentor.id as mentorId, s.mentor.name as mentorName, " +
           "s.mentor.email as mentorEmail, s.sessionType as sessionType, s.venue as venue, " +
           "s.meetingLink as meetingLink, s.isActive as isActive, s.createdAt as createdAt " +
           "FROM Slot s WHERE s.mentor.id = :mentorId ORDER BY s.date ASC, s.time ASC")
    List<SlotProjection> findSlotProjectionsByMentorId(@Param("mentorId") Long mentorId);
    
    @Query("SELECT s.id as id, s.date as date, s.time as time, s.limit as limit, " +
           "s.bookedCount as bookedCount, s.mentor.id as mentorId, s.mentor.name as mentorName, " +
           "s.mentor.email as mentorEmail, s.sessionType as sessionType, s.venue as venue, " +
           "s.meetingLink as meetingLink, s.isActive as isActive, s.createdAt as createdAt " +
           "FROM Slot s ORDER BY s.date ASC, s.time ASC")
    List<SlotProjection> findAllSlotProjections();
    
    @Query("SELECT s.id as id, s.date as date, s.time as time, s.limit as limit, " +
           "s.bookedCount as bookedCount, s.mentor.id as mentorId, s.mentor.name as mentorName, " +
           "s.mentor.email as mentorEmail, s.sessionType as sessionType, s.venue as venue, " +
           "s.meetingLink as meetingLink, s.isActive as isActive, s.createdAt as createdAt " +
           "FROM Slot s WHERE s.id = :id")
    Optional<SlotProjection> findSlotProjectionById(@Param("id") Long id);
}
