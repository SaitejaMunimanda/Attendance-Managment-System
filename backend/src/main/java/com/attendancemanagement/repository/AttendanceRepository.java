package com.attendancemanagement.repository;

import com.attendancemanagement.entity.Attendance;
import com.attendancemanagement.entity.AttendanceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    
    Optional<Attendance> findByUserIdAndAttendanceDate(Long userId, LocalDate date);
    
    List<Attendance> findByUserId(Long userId);
    
    List<Attendance> findByUserIdAndAttendanceDateBetween(Long userId, LocalDate startDate, LocalDate endDate);
    
    List<Attendance> findByAttendanceDateBetween(LocalDate startDate, LocalDate endDate);
    
    @Query("SELECT a FROM Attendance a WHERE a.user.id = :userId AND a.status = :status")
    List<Attendance> findByUserIdAndStatus(@Param("userId") Long userId, @Param("status") AttendanceStatus status);
    
    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.user.id = :userId AND a.status = 'PRESENT'")
    long countPresentByUserId(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.user.id = :userId AND a.status = 'ABSENT'")
    long countAbsentByUserId(@Param("userId") Long userId);
    
    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.user.id = :userId")
    long countTotalAttendanceByUserId(@Param("userId") Long userId);
    
    @Query("SELECT a FROM Attendance a WHERE a.user.id = :userId ORDER BY a.attendanceDate DESC")
    List<Attendance> findLatestAttendanceByUserId(@Param("userId") Long userId);
}
