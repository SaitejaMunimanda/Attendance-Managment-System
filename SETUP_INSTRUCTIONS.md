# Detailed Setup Instructions (Windows)

## 🎯 Complete Step-by-Step Guide for Windows Users

---

## Part 1: Prerequisites Installation

### Step 1.1: Install Java 17

1. Download from [Oracle Java](https://www.oracle.com/java/technologies/downloads/#java17) or [OpenJDK](https://jdk.java.net/17/)
2. Run the installer and follow the setup wizard
3. Verify installation:
   ```cmd
   java -version
   ```
   Should show version 17 or higher

4. Set JAVA_HOME (if not set automatically):
   - Right-click "This PC" → Properties
   - Click "Advanced system settings"
   - Click "Environment Variables"
   - Add new system variable:
     - Variable name: `JAVA_HOME`
     - Variable value: `C:\Program Files\Java\jdk-17` (adjust path as needed)

### Step 1.2: Install Node.js & npm

1. Download from [nodejs.org](https://nodejs.org/) (LTS version recommended)
2. Run installer and follow setup wizard
3. Restart command prompt
4. Verify installation:
   ```cmd
   node --version
   npm --version
   ```

### Step 1.3: Install MySQL Server

1. Download from [mysql.com](https://dev.mysql.com/downloads/mysql/)
2. Run installer
3. Choose setup type: "Developer Default"
4. Continue with MySQL Community Server
5. Configure MySQL Server:
   - Port: `3306` (default)
   - MySQL X Protocol Port: `33060` (default)
6. Configure MySQL Server as a Windows Service (recommended)
7. Create ROOT account:
   - Username: `root`
   - Password: `root` (or your preferred password)
8. Finish installation

9. Verify MySQL:
   ```cmd
   mysql --version
   mysql -u root -p
   # Enter password
   SELECT VERSION();
   EXIT;
   ```

### Step 1.4: Install Maven (if not included with IDE)

1. Download from [maven.apache.org](https://maven.apache.org/download.cgi)
2. Extract to `C:\Program Files\Apache\maven` (or your preferred location)
3. Add to PATH environment variable:
   - Variable name: `M2_HOME`
   - Variable value: `C:\Program Files\Apache\maven\apache-maven-3.9.x`
4. Add to PATH:
   - Append `;%M2_HOME%\bin` to the PATH variable
5. Verify:
   ```cmd
   mvn --version
   ```

### Step 1.5: Install Git (Optional but Recommended)

1. Download from [git-scm.com](https://git-scm.com/download/win)
2. Run installer with default settings
3. Verify:
   ```cmd
   git --version
   ```

---

## Part 2: Database Setup

### Step 2.1: Create Database

Open Command Prompt (or MySQL Command Line Client):

```cmd
mysql -u root -p
```

When prompted, enter your MySQL password (default: `root`)

Then execute:
```sql
CREATE DATABASE attendance_management_db;
USE attendance_management_db;
```

### Step 2.2: Create Tables

Option A: Using the SQL file directly
```cmd
mysql -u root -p attendance_management_db < "path\to\backend\src\main\resources\schema.sql"
```

Option B: Copy-paste SQL
1. Open the SQL file: `backend/src/main/resources/schema.sql`
2. Copy all content
3. Paste in MySQL Command Line:
   ```
   mysql -u root -p
   USE attendance_management_db;
   # Paste the schema.sql content
   ```

### Step 2.3: Verify Tables

```sql
USE attendance_management_db;
SHOW TABLES;
DESC users;
DESC attendance;
```

Should display two tables: `users` and `attendance`

---

## Part 3: Backend Setup

### Step 3.1: Navigate to Backend Directory

```cmd
cd path\to\Attendance-Managment-System\backend
```

### Step 3.2: Configure Database Connection

Edit `src/main/resources/application.properties`:

1. Open the file in a text editor
2. Update if needed:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=root
   # (Or your MySQL password)
   ```
3. Save the file

### Step 3.3: Build Backend

```cmd
mvn clean install
```

This will:
- Download all dependencies
- Compile the code
- Run tests
- Create JAR file

Wait for build to complete (this may take 5-10 minutes on first run)

### Step 3.4: Run Backend

```cmd
mvn spring-boot:run
```

Or, if using an IDE like IntelliJ:
- Right-click on `AttendanceManagementApplication.java`
- Select "Run 'AttendanceManagementApplication.main()'"

Wait for message:
```
Started AttendanceManagementApplication in X.XXX seconds
```

### Step 3.5: Verify Backend

Open in browser: `http://localhost:8080`

You should see JSON response or error 404 (which means server is running)

Test API:
```cmd
curl -X POST http://localhost:8080/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"test123\"}"
```

---

## Part 4: Frontend Setup

### Step 4.1: Open New Command Prompt (Keep Backend Running)

```cmd
# Open a new command prompt (keep the backend one running)
cd path\to\Attendance-Managment-System\frontend
```

### Step 4.2: Install Dependencies

```cmd
npm install
```

This will install:
- React
- React Router
- Axios
- Chart.js
- Tailwind CSS
- And other dependencies

Wait for completion (may take 5-10 minutes)

### Step 4.3: Verify Dependencies

```cmd
npm list react
npm list axios
```

Should show installed versions

### Step 4.4: Start Frontend

```cmd
npm start
```

Browser should automatically open to `http://localhost:3000`

If not, manually go to: `http://localhost:3000`

---

## Part 5: Test the Application

### Step 5.1: Create Admin User

Option A: Using MySQL
```sql
USE attendance_management_db;
INSERT INTO users (email, password, first_name, last_name, role, is_active) 
VALUES ('admin@example.com', '$2a$10$...', 'Admin', 'User', 'ADMIN', 1);
```

Option B: Using API to register as student first, then update role

### Step 5.2: Test Login

1. Go to `http://localhost:3000/login`
2. Enter:
   - Email: `admin@example.com`
   - Password: `admin123`
3. Click Login
4. Should redirect to admin dashboard

### Step 5.3: Test Registration

1. Go to `http://localhost:3000/register`
2. Fill in form:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: password123
   - Enrollment: ENG001
3. Click Register
4. Should redirect to student dashboard

### Step 5.4: Test Student Dashboard

1. View attendance statistics
2. Check charts render
3. View recent attendance table

### Step 5.5: Test Admin Features

1. Go to Students section
2. Add new student
3. Mark Attendance
4. View attendance records

---

## Part 6: Sample Data Setup

### Create Sample Students

Use Admin Dashboard to add students:

1. Click "Add Student"
2. Fill in details:
   ```
   Name: Alice Johnson
   Email: alice@example.com
   Password: alice123
   Enrollment: ENG002
   ```
3. Repeat for more students

Or insert directly:
```sql
INSERT INTO users (email, password, first_name, last_name, role, enrollment_number, is_active) 
VALUES 
('alice@example.com', '$2a$10$...', 'Alice', 'Johnson', 'STUDENT', 'ENG002', 1),
('bob@example.com', '$2a$10$...', 'Bob', 'Smith', 'STUDENT', 'ENG003', 1);
```

---

## Part 7: Troubleshooting

### Backend Issues

#### Issue: Port 8080 already in use
```cmd
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Or change port in application.properties
server.port=8081
```

#### Issue: MySQL Connection Error
```
Check:
1. MySQL service is running (Services app)
2. Username/password correct
3. Database created
4. Port 3306 accessible
```

#### Issue: "Cannot find file" errors
- Use absolute path: `C:\Users\YourName\...`
- Or use forward slashes: `C:/Users/YourName/...`

#### Issue: Java not found
```cmd
# Check Java installation
java -version

# Add JAVA_HOME to PATH:
set JAVA_HOME=C:\Program Files\Java\jdk-17
set PATH=%JAVA_HOME%\bin;%PATH%
```

### Frontend Issues

#### Issue: Port 3000 already in use
```cmd
# Change port
set PORT=3001
npm start
```

#### Issue: npm install fails
```cmd
# Clear cache
npm cache clean --force

# Delete node_modules
rmdir /s /q node_modules
del package-lock.json

# Reinstall
npm install
```

#### Issue: React won't start
```cmd
# Check if backend is running
curl http://localhost:8080

# Check for errors in terminal
# Look for detailed error messages
```

#### Issue: CORS errors
- Ensure backend is running
- Check `api.js` has correct base URL
- Check `SecurityConfig.java` allows CORS

### Database Issues

#### Issue: Cannot connect to MySQL
```cmd
# Start MySQL service
net start MySQL80

# Or use MySQL Command Line Client
```

#### Issue: Wrong password
```cmd
# Reset MySQL password (Windows)
# Stop MySQL service
net stop MySQL80

# Start in safe mode and set password
mysqld --skip-grant-tables

# Update password
mysql -u root
UPDATE mysql.user SET authentication_string=PASSWORD('newpassword') WHERE User='root';
FLUSH PRIVILEGES;
```

---

## Part 8: Development Workflow

### Working with Backend

Edit files in:
- `src/main/java/com/attendancemanagement/`

Backend auto-reloads with Spring Boot DevTools

### Working with Frontend

Edit files in:
- `src/pages/`
- `src/components/`
- `src/services/`

Frontend hot-reloads automatically in browser

### Making API Calls

Use `.env` file (optional):
```
REACT_APP_API_URL=http://localhost:8080/api
```

Then use in code:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
```

---

## Part 9: Deploy to Production

### Backend Deployment (Heroku/AWS)
```cmd
mvn clean package

# Deploy JAR file from target/ folder
```

### Frontend Deployment (Vercel/Netlify)
```cmd
npm build

# Upload 'build' folder to hosting service
```

### Database Setup (AWS RDS/Cloud SQL)
1. Create hosted MySQL instance
2. Update connection string in `application.properties`
3. Run schema.sql on hosted database

---

## Part 10: Production Checklist

- [ ] Change default passwords
- [ ] Update JWT secret (not localhost)
- [ ] Set secure database credentials
- [ ] Enable HTTPS
- [ ] Configure environment variables
- [ ] Test all API endpoints
- [ ] Test all UI features
- [ ] Setup logging
- [ ] Backup database
- [ ] Monitor performance

---

## 🎉 Success Indicators

✅ Backend running on `http://localhost:8080`
✅ Frontend running on `http://localhost:3000`
✅ Can login successfully
✅ Admin can see student list
✅ Student can see dashboard
✅ Charts render correctly
✅ Database tables created
✅ No console errors
✅ All API calls working

---

## 📞 Quick Reference

| Component | Port | URL |
|-----------|------|-----|
| Backend | 8080 | http://localhost:8080 |
| Frontend | 3000 | http://localhost:3000 |
| MySQL | 3306 | localhost:3306 |

| Command | Purpose |
|---------|---------|
| `mvn clean install` | Build backend |
| `mvn spring-boot:run` | Run backend |
| `npm install` | Install dependencies |
| `npm start` | Run frontend |
| `mvn test` | Run backend tests |
| `npm test` | Run frontend tests |

---

**You're all set! Enjoy developing! 🚀**
