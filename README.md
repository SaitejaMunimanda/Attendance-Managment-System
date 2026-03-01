# Attendance Management System

A full-stack web application for managing student attendance with role-based access control. Built with **Spring Boot** (Backend), **React** (Frontend), and **MySQL** (Database).

## Table of Contents
- [Features](#features)
- [System Architecture](#system-architecture)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)

---

## Features

### Admin Functionality
- ✅ Add new students to the system
- ✅ View complete student list
- ✅ Mark attendance (Present/Absent) for multiple students
- ✅ View detailed attendance records for individual students
- ✅ Generate attendance reports  by date range
- ✅ View attendance summary statistics
- ✅ Manage student accounts (activate/deactivate)

### Student Functionality
- ✅ User registration and secure login
- ✅ View personal attendance records
- ✅ View attendance statistics (total, present, absent)
- ✅ Calculate attendance percentage
- ✅ Visualize attendance data with interactive charts (Pie & Bar)
- ✅ Filter attendance by date range

### Security Features
- ✅ JWT token-based authentication
- ✅ Role-based authorization (ADMIN/STUDENT)
- ✅ Password encryption with BCrypt
- ✅ CORS configuration for secure API access
- ✅ Token refresh and expiration handling

---

## System Architecture

```
Attendance Management System
│
├── Frontend (React)
│   ├── Login/Register Pages
│   ├── Admin Dashboard
│   │   ├── Student Management
│   │   ├── Mark Attendance
│   │   └── Attendance Reports
│   └── Student Dashboard
│       ├── View Attendance
│       ├── Attendance Summary
│       └── Charts & Analytics
│
├── Backend (Spring Boot)
│   ├── Authentication Service (JWT)
│   ├── User Service (Student/Admin Management)
│   ├── Attendance Service
│   ├── REST API Controllers
│   └── Database Layer (JPA/Hibernate)
│
└── Database (MySQL)
    ├── users table
    └── attendance table
```

---

## Technologies Used

### Backend
- **Framework:** Spring Boot 3.2.0
- **Language:** Java 17
- **Security:** Spring Security + JWT (JJWT)
- **ORM:** Hibernate/JPA
- **Database:** MySQL 8.0
- **Build Tool:** Maven

### Frontend
- **Library:** React 18.2
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **Charts:** Chart.js & react-chartjs-2
- **Styling:** Tailwind CSS
- **Icons:** React Icons

### Database
- **DBMS:** MySQL 8.0+

---

## Prerequisites

### System Requirements
- Java 17+ (for Backend)
- Node.js 16+ and npm (for Frontend)
- MySQL 8.0+
- Git

### Installed Versions
Verify your installations:
```bash
java -version
node --version
npm --version
mysql --version
```

---

## Installation & Setup

### 1. Database Setup

#### Create Database
```sql
-- Run the schema.sql file from backend/src/main/resources/
CREATE DATABASE attendance_management_db;
USE attendance_management_db;
-- Execute all queries from schema.sql
```

Or using command line:
```bash
mysql -u root -p < backend/src/main/resources/schema.sql
```

#### Update Database Credentials
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

---

### 2. Backend Setup

#### Navigate to Backend Directory
```bash
cd backend
```

#### Build and Run
```bash
# Install dependencies (Maven)
mvn clean install

# Run the application
mvn spring-boot:run
```

Or using IDE:
- Open project in IntelliJ IDEA or Eclipse
- Right-click on `AttendanceManagementApplication.java`
- Select "Run"

#### Verify Backend
- Backend runs on: `http://localhost:8080`
- Test API: `http://localhost:8080/api/auth/login`

---

### 3. Frontend Setup

#### Navigate to Frontend Directory
```bash
cd frontend
```

#### Install Dependencies
```bash
npm install
```

#### Configure Backend URL
Edit `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

#### Start Development Server
```bash
npm start
```

The application opens at: `http://localhost:3000`

---

## Project Structure

### Backend (`/backend`)
```
src/main/java/com/attendancemanagement/
├── AttendanceManagementApplication.java      # Main Spring Boot Class
├── controller/
│   ├── AuthController.java                  # Authentication endpoints
│   ├── AdminController.java                 # Admin operations
│   └── StudentController.java               # Student operations
├── service/
│   ├── AuthService.java
│   ├── UserService.java
│   ├── AttendanceService.java
│   └── CustomUserDetailsService.java
├── entity/
│   ├── User.java
│   ├── Attendance.java
│   ├── Role.java (ENUM)
│   └── AttendanceStatus.java (ENUM)
├── repository/
│   ├── UserRepository.java
│   └── AttendanceRepository.java
├── security/
│   ├── JwtProvider.java
│   ├── JwtAuthenticationFilter.java
│   ├── CustomUserDetails.java
│   ├── JwtAuthenticationEntryPoint.java
│   └── JwtAccessDeniedHandler.java
├── dto/
│   ├── LoginRequestDTO.java
│   ├── LoginResponseDTO.java
│   ├── UserDTO.java
│   ├── AttendanceDTO.java
│   ├── AttendanceSummaryDTO.java
│   └── ApiResponseDTO.java
├── exception/
│   ├── ResourceNotFoundException.java
│   ├── UnauthorizedException.java
│   ├── DuplicateResourceException.java
│   └── GlobalExceptionHandler.java
├── config/
│   └── SecurityConfig.java
└── resources/
    ├── application.properties
    └── schema.sql
```

### Frontend (`/frontend`)
```
src/
├── index.js                              # React entry point
├── App.js                                # Main App component
├── pages/
│   ├── Login.js
│   ├── Register.js
│   ├── AdminDashboard.js
│   ├── StudentDashboard.js
│   ├── MarkAttendance.js
│   └── AddStudent.js
├── components/
│   └── ProtectedRoute.js
├── services/
│   ├── api.js                            # Axios instance
│   ├── authService.js
│   ├── adminService.js
│   └── studentService.js
├── context/
│   └── AuthContext.js
├── utils/
│   └── helpers.js
└── styles/
    └── globals.css
```

---

## API Documentation

See [API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md) for complete API endpoints, request/response examples, and error handling.

### Quick API Examples

#### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}'
```

#### Add Student (Admin)
```bash
curl -X POST http://localhost:8080/api/admin/students \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "firstName":"John",
    "lastName":"Doe",
    "email":"john@example.com",
    "password":"password123",
    "enrollmentNumber":"ENG001"
  }'
```

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('ADMIN', 'STUDENT') DEFAULT 'STUDENT',
    phone_number VARCHAR(20),
    enrollment_number VARCHAR(50) UNIQUE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Attendance Table
```sql
CREATE TABLE attendance (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('PRESENT', 'ABSENT') DEFAULT 'ABSENT',
    remarks VARCHAR(255),
    marked_by_admin_id BIGINT,
    marked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (marked_by_admin_id) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE KEY unique_attendance (user_id, attendance_date)
);
```

---

## Default Test Accounts

### Admin Account
- **Email:** admin@example.com
- **Password:** admin123
- **Role:** ADMIN

### Student Account
- **Email:** student@example.com
- **Password:** student123
- **Role:** STUDENT
- **Enrollment:** ENG001

*(Create these users after starting the application)*

---

## Troubleshooting

### Backend Issues

#### Port 8080 Already in Use
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8080
kill -9 <PID>
```

#### MySQL Connection Error
- Verify MySQL is running
- Check credentials in `application.properties`
- Ensure database schema is created

#### JWT Token Errors
- Token may have expired (24-hour default)
- Ensure correct format: `Authorization: Bearer <token>`

### Frontend Issues

#### npm install Fails
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### React App Won't Start
- Check if port 3000 is available
- Ensure backend is running on 8080
- Check browser console for errors

---

## Contributing

1. Create feature branches
2. Follow existing code structure
3. Test thoroughly before committing
4. Update documentation as needed

---

## License

MIT License - feel free to use this project for educational purposes.

---

## Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Built with ❤️ for Attendance Management**
