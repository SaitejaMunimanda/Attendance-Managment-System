# Database Persistence Issue - Root Cause & Fix

## ❌ Problem Identified

**Issue**: Data saved to database but disappearing after application restart or over time.

**Root Cause**: The application was configured to automatically drop and recreate the database schema on every startup:

```properties
# BEFORE (WRONG) - This configuration was causing data loss:
spring.sql.init.mode=always
spring.sql.init.data-locations=classpath:schema.sql
```

Combined with schema.sql containing:
```sql
DROP TABLE IF EXISTS attendance;
DROP TABLE IF EXISTS users;
```

**What was happening**:
1. Application starts
2. Spring Boot sees `spring.sql.init.mode=always`
3. It executes `schema.sql` file
4. The DROP statements delete ALL existing data
5. Tables are recreated as empty
6. All previous attendance data is lost ❌

## ✅ Solution Applied

### 1. Disabled Auto Schema Initialization
**File**: [backend/src/main/resources/application.properties](backend/src/main/resources/application.properties)

Changed:
```properties
# SQL Initialization - CHANGED from 'always' to 'never'
spring.sql.init.mode=never
```

This prevents automatic execution of schema.sql on every startup.

### 2. Removed DROP Statements from Schema
**File**: [backend/src/main/resources/schema.sql](backend/src/main/resources/schema.sql)

Changed from:
```sql
DROP TABLE IF EXISTS attendance;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    ...
);
```

To:
```sql
CREATE TABLE IF NOT EXISTS users (
    ...
);

CREATE TABLE IF NOT EXISTS attendance (
    ...
);
```

**Benefits**:
- Tables are only created if they don't already exist
- Existing data is never deleted
- Safe for production environments

## 📋 Setup Instructions (One-Time)

### First Time Setup

If this is your first time running the application and tables don't exist, you have two options:

#### Option A: Let Hibernate Create Tables (Automatic)
The application has `spring.jpa.hibernate.ddl-auto=update` enabled, which means:
- Hibernate will automatically create tables on first startup
- Tables will be updated as entity definitions change
- **No data is deleted**

Just start the application normally:
```bash
java -jar target/attendance-management-system-1.0.0.jar
```

#### Option B: Manually Execute schema.sql (Optional)
If you want to manually create the schema, run in MySQL:
```sql
-- In MySQL Workbench or MySQL CLI:
source C:/path/to/backend/src/main/resources/schema.sql;
```

### Production Configuration

For production, update application.properties:
```properties
# Production recommended settings
spring.sql.init.mode=never
spring.jpa.hibernate.ddl-auto=validate
```

This ensures:
- No automatic schema modifications
- Validates entity mappings match database schema
- Maximum data safety

## 🧪 Testing the Fix

### Step 1: Start Backend
```bash
cd backend
java -jar target/attendance-management-system-1.0.0.jar
```

### Step 2: Register Admin & Students
```bash
# Admin Registration
curl -X POST http://localhost:8080/api/auth/register/admin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123",
    "firstName": "Admin",
    "lastName": "User",
    "phoneNumber": "1234567890"
  }'

# Get the token from response, then mark attendance
```

### Step 3: Mark Attendance
```bash
curl -X POST http://localhost:8080/api/admin/attendance/mark \
  -H "Authorization: Bearer {TOKEN_HERE}" \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": 2,
    "attendanceDate": "2026-02-23",
    "status": "PRESENT",
    "remarks": "Present"
  }'
```

### Step 4: Verify Data Persists
Check database before and after application restart:
```bash
# In MySQL:
SELECT * FROM attendance_management_db.attendance;
```

### Step 5: Restart Application
```bash
# Kill existing application (Ctrl+C)
# Restart it
java -jar target/attendance-management-system-1.0.0.jar
```

### Step 6: Verify Data Still Exists
```bash
# Query again - data should still be there!
SELECT * FROM attendance_management_db.attendance;
```

## 📊 Configuration Summary

| Setting | Before | After | Reason |
|---------|--------|-------|--------|
| `spring.sql.init.mode` | `always` | `never` | Prevent data loss on restart |
| schema.sql statements | `DROP TABLE IF EXISTS` | `CREATE TABLE IF NOT EXISTS` | Preserve existing data |
| `spring.jpa.hibernate.ddl-auto` | `update` | `update` | Hibernate manages schema |

## 🔐 Important Notes

1. **Database Connection**: Ensure MySQL is running and accessible at `localhost:3306`
2. **Credentials**: Default is `root:mysql` (configured in application.properties)
3. **First Setup**: On first run, Hibernate will create all necessary tables
4. **Data Safety**: After this fix, data will persist across application restarts

## ✨ What Changed

### Application Properties
```properties
# BEFORE
spring.sql.init.mode=always
spring.sql.init.data-locations=classpath:schema.sql

# AFTER  
spring.sql.init.mode=never
# spring.sql.init.data-locations=classpath:schema.sql (commented out)
```

### Schema File
- Removed all `DROP TABLE IF EXISTS` statements
- Changed all `CREATE TABLE` to `CREATE TABLE IF NOT EXISTS`
- Schema is now safe to run multiple times without data loss

## 🚀 Next Steps

1. ✅ Application rebuilt and restarted with new configuration
2. ✅ Database changes applied (schema.sql updated)
3. Test full workflow: Register → Mark Attendance → Restart → Verify Data
4. If needed, you can manually run schema.sql only once for initial setup

---

**Status**: Fix applied and deployed | **Date**: Feb 23, 2026 | **Impact**: Data now persists across application restarts
