# Database Setup Guide

## Prerequisites
- MySQL Server installed and running on `localhost:3306`
- MySQL credentials: `root` / `mysql` (as configured in `application.properties`)

## Step 1: Start MySQL Server

### On Windows
```powershell
# If MySQL is installed as a service
net start MySQL80

# Or use MySQL Command Line Client
# You can find it in: C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe
```

### Verify MySQL is Running
```powershell
mysql -u root -p
# Enter password: mysql
```

## Step 2: Create Database Manually (if needed)

If the application doesn't auto-create the database, run this SQL:

```sql
CREATE DATABASE IF NOT EXISTS attendance_management_db;
USE attendance_management_db;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('ADMIN', 'STUDENT') NOT NULL DEFAULT 'STUDENT',
    phone_number VARCHAR(20),
    enrollment_number VARCHAR(50) UNIQUE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_enrollment_number (enrollment_number)
);

-- Create Attendance Table
CREATE TABLE IF NOT EXISTS attendance (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('PRESENT', 'ABSENT') NOT NULL DEFAULT 'ABSENT',
    remarks VARCHAR(255),
    marked_by_admin_id BIGINT,
    marked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (marked_by_admin_id) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE KEY unique_attendance (user_id, attendance_date),
    INDEX idx_user_id (user_id),
    INDEX idx_attendance_date (attendance_date),
    INDEX idx_status (status)
);
```

## Step 3: Update Backend Application

1. Navigate to backend directory:
```powershell
cd C:\Users\saite\OneDrive\Desktop\Projects\Attendance-Managment-System\backend
```

2. Build the application:
```powershell
mvn clean compile
```

3. Run the application:
```powershell
java -jar target/attendance-management-system-1.0.0.jar
```

Or use Maven directly:
```powershell
mvn spring-boot:run
```

## Step 4: Verify Database Connection

The application will:
1. Connect to MySQL on localhost:3306
2. Automatically execute `schema.sql` to create tables
3. Show SQL statements in console (show-sql=true)
4. Be ready to accept API requests on `http://localhost:8080/api`

## Step 5: Test Data Insertion

Create a new user via API:
```bash
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "email": "student@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "1234567890",
  "enrollmentNumber": "2021001"
}
```

## Troubleshooting

### Issue: "Unknown database 'attendance_management_db'"
**Solution:** 
- Ensure MySQL server is running
- Create database manually using SQL commands above
- Check that `root:mysql` credentials are correct

### Issue: "Connection refused"
**Solution:**
- Verify MySQL is running: `netstat -ano | findstr :3306`
- Restart MySQL service: `net stop MySQL80` then `net start MySQL80`

### Issue: "Access denied for user 'root'@'localhost'"
**Solution:**
- Change `spring.datasource.password` in `application.properties` to your MySQL root password
- Or reset MySQL root password

### Issue: Data not persisting
**Solution:**
- Check that `@Transactional` annotations are present on service methods
- Verify `spring.jpa.hibernate.ddl-auto=update` is set
- Check MySQL error logs: `C:\ProgramData\MySQL\MySQL Server 8.0\Data`

## Application Properties Reference

```properties
# Current Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/attendance_management_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=mysql

# Database will auto-create tables on first run
# SQL statements will be visible in console
# Transactions are enabled on all service methods
```

## Database Schema

### Users Table
- Stores both admin and student users
- Roles: ADMIN, STUDENT
- Email and enrollment number are unique

### Attendance Table
- Links to Users via user_id
- Marked by Admin via marked_by_admin_id
- Unique constraint on (user_id, attendance_date) - one entry per student per day
- Status: PRESENT or ABSENT
