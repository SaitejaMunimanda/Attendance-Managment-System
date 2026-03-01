package com.attendancemanagement.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MarkAttendanceRequestDTO {
    private Long studentId;
    private LocalDate attendanceDate;
    private String status;
    private String remarks;
}
