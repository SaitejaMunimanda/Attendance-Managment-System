package com.attendancemanagement.controller;

import com.attendancemanagement.dto.ApiResponseDTO;
import com.attendancemanagement.dto.AttendanceDTO;
import com.attendancemanagement.dto.AttendanceSummaryDTO;
import com.attendancemanagement.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/student")
@CrossOrigin(origins = "*", maxAge = 3600)
public class StudentController {

    @Autowired
    private AttendanceService attendanceService;

    @GetMapping("/attendance")
    public ResponseEntity<ApiResponseDTO<List<AttendanceDTO>>> getMyAttendance(
            @RequestParam Long studentId) {
        List<AttendanceDTO> response = attendanceService.getAttendanceByStudent(studentId);
        ApiResponseDTO<List<AttendanceDTO>> body = new ApiResponseDTO<>(true, "Your attendance records retrieved successfully", response);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/attendance/range")
    public ResponseEntity<ApiResponseDTO<List<AttendanceDTO>>> getMyAttendanceByDateRange(
            @RequestParam Long studentId,
            @RequestParam String startDate,
            @RequestParam String endDate) {
        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = LocalDate.parse(endDate);
        List<AttendanceDTO> response = attendanceService.getAttendanceByDateRange(studentId, start, end);
        ApiResponseDTO<List<AttendanceDTO>> body = new ApiResponseDTO<>(true, "Your attendance records retrieved successfully", response);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/attendance/summary")
    public ResponseEntity<ApiResponseDTO<AttendanceSummaryDTO>> getAttendanceSummary(
            @RequestParam Long studentId) {
        AttendanceSummaryDTO response = attendanceService.getAttendanceSummary(studentId);
        ApiResponseDTO<AttendanceSummaryDTO> body = new ApiResponseDTO<>(true, "Your attendance summary retrieved successfully", response);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponseDTO<AttendanceSummaryDTO>> getDashboard(
            @RequestParam Long studentId) {
        AttendanceSummaryDTO summary = attendanceService.getAttendanceSummary(studentId);
        ApiResponseDTO<AttendanceSummaryDTO> body = new ApiResponseDTO<>(true, "Dashboard data retrieved successfully", summary);
        return ResponseEntity.ok(body);
    }
}
