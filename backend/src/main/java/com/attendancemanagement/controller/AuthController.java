package com.attendancemanagement.controller;

import com.attendancemanagement.dto.ApiResponseDTO;
import com.attendancemanagement.dto.CreateUserRequestDTO;
import com.attendancemanagement.dto.LoginRequestDTO;
import com.attendancemanagement.dto.LoginResponseDTO;
import com.attendancemanagement.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponseDTO<LoginResponseDTO>> login(@RequestBody LoginRequestDTO request) {
        LoginResponseDTO response = authService.login(request);
        ApiResponseDTO<LoginResponseDTO> body = new ApiResponseDTO<>(true, "Login successful", response);
        return ResponseEntity.ok(body);
    }

    @PostMapping("/login/student")
    public ResponseEntity<ApiResponseDTO<LoginResponseDTO>> loginStudent(@RequestBody LoginRequestDTO request) {
        LoginResponseDTO response = authService.login(request);
        ApiResponseDTO<LoginResponseDTO> body = new ApiResponseDTO<>(true, "Student login successful", response);
        return ResponseEntity.ok(body);
    }

    @PostMapping("/login/admin")
    public ResponseEntity<ApiResponseDTO<LoginResponseDTO>> loginAdmin(@RequestBody LoginRequestDTO request) {
        LoginResponseDTO response = authService.login(request);
        ApiResponseDTO<LoginResponseDTO> body = new ApiResponseDTO<>(true, "Admin login successful", response);
        return ResponseEntity.ok(body);
    }

    @PostMapping("/register/student")
    public ResponseEntity<ApiResponseDTO<LoginResponseDTO>> registerStudent(@RequestBody CreateUserRequestDTO request) {
        LoginResponseDTO response = authService.registerStudent(request);
        ApiResponseDTO<LoginResponseDTO> body = new ApiResponseDTO<>(true, "Registration successful", response);
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    @PostMapping("/register/admin")
    public ResponseEntity<ApiResponseDTO<LoginResponseDTO>> registerAdmin(@RequestBody CreateUserRequestDTO request) {
        LoginResponseDTO response = authService.registerAdmin(request);
        ApiResponseDTO<LoginResponseDTO> body = new ApiResponseDTO<>(true, "Admin registration successful", response);
        return ResponseEntity.status(HttpStatus.CREATED).body(body);
    }

    // convenience endpoint so the frontend can continue using /auth/register
    @PostMapping("/register")
    public ResponseEntity<ApiResponseDTO<LoginResponseDTO>> register(@RequestBody CreateUserRequestDTO request) {
        // treat general register as student registration
        return registerStudent(request);
    }
}
