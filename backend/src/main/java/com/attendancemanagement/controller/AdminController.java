package com.attendancemanagement.controller;

import com.attendancemanagement.dto.*;
import com.attendancemanagement.security.CustomUserDetails;
import com.attendancemanagement.service.AttendanceService;
import com.attendancemanagement.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AdminController {

    @Autowired
    private UserService userService;

    @Autowired
    private AttendanceService attendanceService;

    // ============== Student Management ==============

    @PostMapping("/students")
    public ResponseEntity<ApiResponseDTO<UserDTO>> addStudent(@RequestBody CreateUserRequestDTO request) {
        UserDTO response = userService.createStudent(request);
        ApiResponseDTO<UserDTO> body = new ApiResponseDTO<>(true, "Student added successfully", response);
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    @GetMapping("/students")
    public ResponseEntity<ApiResponseDTO<List<UserDTO>>> getAllStudents() {
        List<UserDTO> response = userService.getAllStudents();
        ApiResponseDTO<List<UserDTO>> body = new ApiResponseDTO<>(true, "Students retrieved successfully", response);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/students/{studentId}")
    public ResponseEntity<ApiResponseDTO<UserDTO>> getStudentById(@PathVariable Long studentId) {
        UserDTO response = userService.getUserById(studentId);
        ApiResponseDTO<UserDTO> body = new ApiResponseDTO<>(true, "Student retrieved successfully", response);
        return ResponseEntity.ok(body);
    }

    @PutMapping("/students/{studentId}")
    public ResponseEntity<ApiResponseDTO<UserDTO>> updateStudent(
            @PathVariable Long studentId,
            @RequestBody CreateUserRequestDTO request) {
        UserDTO response = userService.updateUser(studentId, request);
        ApiResponseDTO<UserDTO> body = new ApiResponseDTO<>(true, "Student updated successfully", response);
        return ResponseEntity.ok(body);
    }

    @DeleteMapping("/students/{studentId}")
    public ResponseEntity<ApiResponseDTO<Void>> deleteStudent(@PathVariable Long studentId) {
        userService.deleteUser(studentId);
        ApiResponseDTO<Void> body = new ApiResponseDTO<>(true, "Student deleted successfully", null);
        return ResponseEntity.ok(body);
    }

    @PutMapping("/students/{studentId}/activate")
    public ResponseEntity<ApiResponseDTO<Void>> activateStudent(@PathVariable Long studentId) {
        userService.activateUser(studentId);
        ApiResponseDTO<Void> body = new ApiResponseDTO<>(true, "Student activated successfully", null);
        return ResponseEntity.ok(body);
    }

    // ============== Attendance Management ==============

    @PostMapping("/attendance/mark")
    public ResponseEntity<ApiResponseDTO<AttendanceDTO>> markAttendance(
            @RequestBody MarkAttendanceRequestDTO request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        Long adminId = userDetails.getId();
        
        AttendanceDTO response = attendanceService.markAttendance(request, adminId);
        ApiResponseDTO<AttendanceDTO> body = new ApiResponseDTO<>(true, "Attendance marked successfully", response);
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    @GetMapping("/attendance/{studentId}")
    public ResponseEntity<ApiResponseDTO<List<AttendanceDTO>>> getStudentAttendance(
            @PathVariable Long studentId) {
        List<AttendanceDTO> response = attendanceService.getAttendanceByStudent(studentId);
        ApiResponseDTO<List<AttendanceDTO>> body = new ApiResponseDTO<>(true, "Attendance retrieved successfully", response);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/attendance/summary/{studentId}")
    public ResponseEntity<ApiResponseDTO<AttendanceSummaryDTO>> getAttendanceSummary(
            @PathVariable Long studentId) {
        AttendanceSummaryDTO response = attendanceService.getAttendanceSummary(studentId);
        ApiResponseDTO<AttendanceSummaryDTO> body = new ApiResponseDTO<>(true, "Attendance summary retrieved successfully", response);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/attendance/date/{date}")
    public ResponseEntity<ApiResponseDTO<List<AttendanceDTO>>> getAttendanceByDate(
            @PathVariable String date) {
        LocalDate attendanceDate = LocalDate.parse(date);
        List<AttendanceDTO> response = attendanceService.getAllAttendanceByDate(attendanceDate);
        ApiResponseDTO<List<AttendanceDTO>> body = new ApiResponseDTO<>(true, "Attendance retrieved successfully", response);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/attendance/report")
    public ResponseEntity<ApiResponseDTO<List<AttendanceDTO>>> getAttendanceReport(
            @RequestParam String startDate,
            @RequestParam String endDate) {
        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = LocalDate.parse(endDate);
        List<AttendanceDTO> response = attendanceService.getAttendanceReport(start, end);
        ApiResponseDTO<List<AttendanceDTO>> body = new ApiResponseDTO<>(true, "Attendance report retrieved successfully", response);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/dashboard/summary")
    public ResponseEntity<ApiResponseDTO<String>> getDashboardSummary() {
        List<UserDTO> students = userService.getAllStudents();
        String summary = "Total Students: " + students.size();
        ApiResponseDTO<String> body = new ApiResponseDTO<>(true, "Dashboard summary retrieved", summary);
        return ResponseEntity.ok(body);
    }
}
