# Quick Start Guide

## Prerequisites
- Java 17+
- Node.js & npm
- MySQL 8.0+

## Step 1: Database Setup

### Option A: Using MySQL Shell
```bash
mysql -u root -p < "backend/src/main/resources/schema.sql"
```

### Option B: Manual Setup
1. Open MySQL Workbench or CLI
2. Create database:
   ```sql
   CREATE DATABASE attendance_management_db;
   ```
3. Copy contents of `backend/src/main/resources/schema.sql` and execute

## Step 2: Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Expected: Application starts on `http://localhost:8080`

## Step 3: Frontend Setup

```bash
cd frontend
npm install
npm start
```

Expected: Browser opens at `http://localhost:3000`

## Step 4: Test Login

### Admin Login
- Email: Create an admin user first via database or API
- Or modify code to create default admin

### Student Login  
- Register as a new student from the registration page

## Common Issues

### MySQL Connection Failed
- Check if MySQL is running
- Verify username/password in `application.properties`
- Check database name is `attendance_management_db`

### Port Already in Use
- Backend: Change port in `application.properties` (server.port)
- Frontend: Set PORT=3001 npm start (Windows)

### npm modules issue
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

For detailed API documentation, see `backend/API_DOCUMENTATION.md`
