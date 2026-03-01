package com.attendancemanagement.service;

import com.attendancemanagement.dto.LoginRequestDTO;
import com.attendancemanagement.dto.LoginResponseDTO;
import com.attendancemanagement.dto.CreateUserRequestDTO;
import com.attendancemanagement.entity.User;
import com.attendancemanagement.exception.UnauthorizedException;
import com.attendancemanagement.repository.UserRepository;
import com.attendancemanagement.security.JwtProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserService userService;

    public LoginResponseDTO login(LoginRequestDTO request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );

            String token = jwtProvider.generateToken(authentication);

            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new UnauthorizedException("User not found"));

            return LoginResponseDTO.builder()
                    .token(token)
                    .email(user.getEmail())
                    .role(user.getRole().toString())
                    .userId(user.getId())
                    .fullName(user.getFullName())
                    .build();

        } catch (AuthenticationException ex) {
            throw new UnauthorizedException("Invalid email or password");
        }
    }

    public LoginResponseDTO registerStudent(CreateUserRequestDTO request) {
        userService.createStudent(request);

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UnauthorizedException("User not found after registration"));

        String token = jwtProvider.generateTokenFromEmail(request.getEmail(), user.getRole().toString());

        return LoginResponseDTO.builder()
                .token(token)
                .email(user.getEmail())
                .role(user.getRole().toString())
                .userId(user.getId())
                .fullName(user.getFullName())
                .build();
    }

    public LoginResponseDTO registerAdmin(CreateUserRequestDTO request) {
        userService.createAdmin(request);

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UnauthorizedException("User not found after registration"));

        String token = jwtProvider.generateTokenFromEmail(request.getEmail(), user.getRole().toString());

        return LoginResponseDTO.builder()
                .token(token)
                .email(user.getEmail())
                .role(user.getRole().toString())
                .userId(user.getId())
                .fullName(user.getFullName())
                .build();
    }
}
