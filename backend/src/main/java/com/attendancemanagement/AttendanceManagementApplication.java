package com.attendancemanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.modelmapper.ModelMapper;

@SpringBootApplication
public class AttendanceManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(AttendanceManagementApplication.class, args);
    }

    @Bean
    public ModelMapper modelMapper() {
        return new ModelMapper();
    }

    // seed a default admin account on startup
    @Bean
    public org.springframework.boot.CommandLineRunner dataInitializer(com.attendancemanagement.service.UserService userService,
                                                                        com.attendancemanagement.repository.UserRepository userRepository,
                                                                        org.springframework.security.crypto.password.PasswordEncoder passwordEncoder) {
        return args -> {
            // check if an admin with email admin@admin.com exists, otherwise create with username admin/password
            String adminEmail = "admin"; // simple username login
            if (userRepository.findByEmail(adminEmail).isEmpty()) {
                com.attendancemanagement.dto.CreateUserRequestDTO req = new com.attendancemanagement.dto.CreateUserRequestDTO();
                req.setEmail(adminEmail);
                req.setPassword("admin");
                req.setFirstName("Default");
                req.setLastName("Admin");
                req.setPhoneNumber(null);
                // note: enrollment number not used for admin
                userService.createAdmin(req);
                System.out.println("Default admin created (email: " + adminEmail + ", password: admin)");
            }
        };
    }
}
