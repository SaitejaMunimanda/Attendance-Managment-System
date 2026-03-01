package com.attendancemanagement.service;

import com.attendancemanagement.dto.AttendanceDTO;
import com.attendancemanagement.dto.AttendanceSummaryDTO;
import com.attendancemanagement.dto.MarkAttendanceRequestDTO;
import com.attendancemanagement.entity.Attendance;
import com.attendancemanagement.entity.AttendanceStatus;
import com.attendancemanagement.entity.Role;
import com.attendancemanagement.entity.User;
import com.attendancemanagement.exception.ResourceNotFoundException;
import com.attendancemanagement.exception.UnauthorizedException;
import com.attendancemanagement.repository.AttendanceRepository;
import com.attendancemanagement.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    public AttendanceDTO markAttendance(MarkAttendanceRequestDTO request, Long adminId) {
        User admin = userRepository.findById(adminId)
                .orElseThrow(() -> new ResourceNotFoundException("Admin not found"));

        if (!admin.getRole().equals(Role.ADMIN)) {
            throw new UnauthorizedException("Only admins can mark attendance");
        }

        User student = userRepository.findById(request.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + request.getStudentId()));

        if (!student.getRole().equals(Role.STUDENT)) {
            throw new UnauthorizedException("Can only mark attendance for students");
        }

        Attendance existingAttendance = attendanceRepository.findByUserIdAndAttendanceDate(
                request.getStudentId(), request.getAttendanceDate()
        ).orElse(null);

        if (existingAttendance != null) {
            existingAttendance.setStatus(AttendanceStatus.valueOf(request.getStatus().toUpperCase()));
            existingAttendance.setRemarks(request.getRemarks());
            existingAttendance.setMarkedByAdmin(admin);
            attendanceRepository.save(existingAttendance);
        } else {
            Attendance attendance = new Attendance();
            attendance.setUser(student);
            attendance.setAttendanceDate(request.getAttendanceDate());
            attendance.setStatus(AttendanceStatus.valueOf(request.getStatus().toUpperCase()));
            attendance.setRemarks(request.getRemarks());
            attendance.setMarkedByAdmin(admin);
            attendanceRepository.save(attendance);
        }

        return getAttendanceByDateAndStudent(request.getStudentId(), request.getAttendanceDate());
    }

    public List<AttendanceDTO> getAttendanceByStudent(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + studentId));

        List<Attendance> attendanceList = attendanceRepository.findByUserId(studentId);
        return attendanceList.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<AttendanceDTO> getAttendanceByDateRange(Long studentId, LocalDate startDate, LocalDate endDate) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + studentId));

        List<Attendance> attendanceList = attendanceRepository.findByUserIdAndAttendanceDateBetween(studentId, startDate, endDate);
        return attendanceList.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public AttendanceSummaryDTO getAttendanceSummary(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + studentId));

        long totalClasses = attendanceRepository.countTotalAttendanceByUserId(studentId);
        long presentCount = attendanceRepository.countPresentByUserId(studentId);
        long absentCount = attendanceRepository.countAbsentByUserId(studentId);

        double attendancePercentage = totalClasses > 0 ? (double) presentCount / totalClasses * 100 : 0.0;

        return AttendanceSummaryDTO.builder()
                .userId(studentId)
                .studentName(student.getFullName())
                .enrollmentNumber(student.getEnrollmentNumber())
                .totalClasses(totalClasses)
                .presentCount(presentCount)
                .absentCount(absentCount)
                .attendancePercentage(Math.round(attendancePercentage * 100.0) / 100.0)
                .build();
    }

    public List<AttendanceDTO> getAllAttendanceByDate(LocalDate date) {
        List<Attendance> attendanceList = attendanceRepository.findByAttendanceDateBetween(date, date);
        return attendanceList.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<AttendanceDTO> getAttendanceReport(LocalDate startDate, LocalDate endDate) {
        List<Attendance> attendanceList = attendanceRepository.findByAttendanceDateBetween(startDate, endDate);
        return attendanceList.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private AttendanceDTO mapToDTO(Attendance attendance) {
        AttendanceDTO dto = new AttendanceDTO();
        dto.setId(attendance.getId());
        dto.setUserId(attendance.getUser().getId());
        dto.setStudentName(attendance.getUser().getFullName());
        dto.setEnrollmentNumber(attendance.getUser().getEnrollmentNumber());
        dto.setAttendanceDate(attendance.getAttendanceDate());
        dto.setStatus(attendance.getStatus().toString());
        dto.setRemarks(attendance.getRemarks());
        if (attendance.getMarkedByAdmin() != null) {
            dto.setMarkedByAdminName(attendance.getMarkedByAdmin().getFullName());
        }
        dto.setMarkedAt(attendance.getMarkedAt());
        return dto;
    }

    private AttendanceDTO getAttendanceByDateAndStudent(Long studentId, LocalDate date) {
        Attendance attendance = attendanceRepository.findByUserIdAndAttendanceDate(studentId, date)
                .orElseThrow(() -> new ResourceNotFoundException("Attendance record not found"));
        return mapToDTO(attendance);
    }
}
