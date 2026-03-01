package com.attendancemanagement.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateUserRequestDTO {
    private String email;
    private String password;
    private String firstName;
    private String lastName;
    private String role;
    private String phoneNumber;
    private String enrollmentNumber;
}
