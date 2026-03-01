package com.attendancemanagement.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AttendanceDTO {
    private Long id;
    private Long userId;
    private String studentName;
    private String enrollmentNumber;
    private LocalDate attendanceDate;
    private String status;
    private String remarks;
    private String markedByAdminName;
    private LocalDateTime markedAt;
}
