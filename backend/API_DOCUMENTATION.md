# Attendance Management System - API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
All endpoints except `/auth/*` require JWT token in the `Authorization` header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints (`POST /auth/*`)

### 1. Login
**Endpoint:** `POST /auth/login`
```json
{
  "email": "student@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzUxMiJ9...",
    "email": "student@example.com",
    "role": "STUDENT",
    "userId": 1,
    "fullName": "John Doe"
  }
}
```

### 2. Register (Student)
**Endpoint:** `POST /auth/register`
```json
{
  "email": "newstudent@example.com",
  "password": "password123",
  "firstName": "Jane",
  "lastName": "Doe",
  "phoneNumber": "1234567890",
  "enrollmentNumber": "ENG001"
}
```
**Response:** Same as login with generated token

---

## Admin Endpoints

### Student Management

#### 3. Add Student
**Endpoint:** `POST /admin/students`
**Role Required:** ADMIN
```json
{
  "email": "student@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "1234567890",
  "enrollmentNumber": "ENG001"
}
```

#### 4. Get All Students
**Endpoint:** `GET /admin/students`
**Role Required:** ADMIN
**Response:**
```json
{
  "success": true,
  "message": "Students retrieved successfully",
  "data": [
    {
      "id": 1,
      "email": "student@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "STUDENT",
      "phoneNumber": "1234567890",
      "enrollmentNumber": "ENG001",
      "isActive": true
    }
  ]
}
```

#### 5. Get Student by ID
**Endpoint:** `GET /admin/students/{studentId}`
**Role Required:** ADMIN

#### 6. Update Student
**Endpoint:** `PUT /admin/students/{studentId}`
**Role Required:** ADMIN
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "phoneNumber": "9876543210",
  "enrollmentNumber": "ENG002"
}
```

#### 7. Delete Student
**Endpoint:** `DELETE /admin/students/{studentId}`
**Role Required:** ADMIN

#### 8. Activate Student
**Endpoint:** `PUT /admin/students/{studentId}/activate`
**Role Required:** ADMIN

### Attendance Management

#### 9. Mark Attendance
**Endpoint:** `POST /admin/attendance/mark`
**Role Required:** ADMIN
```json
{
  "studentId": 1,
  "attendanceDate": "2024-01-15",
  "status": "PRESENT",
  "remarks": "Attended class"
}
```

#### 10. Get Student Attendance
**Endpoint:** `GET /admin/attendance/{studentId}`
**Role Required:** ADMIN

#### 11. Get Attendance Summary (for a student)
**Endpoint:** `GET /admin/attendance/summary/{studentId}`
**Role Required:** ADMIN
**Response:**
```json
{
  "success": true,
  "message": "Attendance summary retrieved successfully",
  "data": {
    "userId": 1,
    "studentName": "John Doe",
    "enrollmentNumber": "ENG001",
    "totalClasses": 25,
    "presentCount": 23,
    "absentCount": 2,
    "attendancePercentage": 92.0
  }
}
```

#### 12. Get Attendance by Date
**Endpoint:** `GET /admin/attendance/date/{date}`
**Role Required:** ADMIN
**Parameters:**
- date: `YYYY-MM-DD` format

#### 13. Get Attendance Report
**Endpoint:** `GET /admin/attendance/report?startDate=2024-01-01&endDate=2024-01-31`
**Role Required:** ADMIN

#### 14. Dashboard Summary
**Endpoint:** `GET /admin/dashboard/summary`
**Role Required:** ADMIN

---

## Student Endpoints

#### 15. Get My Attendance
**Endpoint:** `GET /student/attendance?studentId={studentId}`
**Role Required:** STUDENT

#### 16. Get My Attendance by Date Range
**Endpoint:** `GET /student/attendance/range?studentId={studentId}&startDate=2024-01-01&endDate=2024-01-31`
**Role Required:** STUDENT

#### 17. Get My Attendance Summary
**Endpoint:** `GET /student/attendance/summary?studentId={studentId}`
**Role Required:** STUDENT
**Response:** Same as endpoint #11

#### 18. Get My Dashboard
**Endpoint:** `GET /student/dashboard?studentId={studentId}`
**Role Required:** STUDENT

---

## Error Responses

### Unauthorized (401)
```json
{
  "success": false,
  "message": "Unauthorized: Invalid token",
  "data": null
}
```

### Forbidden (403)
```json
{
  "success": false,
  "message": "Access Denied: You do not have permission to access this resource",
  "data": null
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "User not found with ID: 999",
  "data": null
}
```

### Conflict (409)
```json
{
  "success": false,
  "message": "User with this email already exists",
  "data": null
}
```

### Server Error (500)
```json
{
  "success": false,
  "message": "An error occurred: Internal Server Error",
  "data": null
}
```
