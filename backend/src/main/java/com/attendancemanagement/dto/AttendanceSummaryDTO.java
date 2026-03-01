package com.attendancemanagement.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendanceSummaryDTO {
    private Long userId;
    private String studentName;
    private String enrollmentNumber;
    private Long totalClasses;
    private Long presentCount;
    private Long absentCount;
    private Double attendancePercentage;
}
