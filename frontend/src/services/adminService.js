import api from './api';

const adminService = {
    // Student Management
    addStudent: (studentData) => {
        return api.post('/admin/students', studentData);
    },

    getAllStudents: () => {
        return api.get('/admin/students');
    },

    getStudentById: (studentId) => {
        return api.get(`/admin/students/${studentId}`);
    },

    updateStudent: (studentId, studentData) => {
        return api.put(`/admin/students/${studentId}`, studentData);
    },

    deleteStudent: (studentId) => {
        return api.delete(`/admin/students/${studentId}`);
    },

    activateStudent: (studentId) => {
        return api.put(`/admin/students/${studentId}/activate`);
    },

    // Attendance Management
    markAttendance: (attendanceData) => {
        return api.post('/admin/attendance/mark', attendanceData);
    },

    getStudentAttendance: (studentId) => {
        return api.get(`/admin/attendance/${studentId}`);
    },

    getAttendanceSummary: (studentId) => {
        return api.get(`/admin/attendance/summary/${studentId}`);
    },

    getAttendanceByDate: (date) => {
        return api.get(`/admin/attendance/date/${date}`);
    },

    getAttendanceReport: (startDate, endDate) => {
        return api.get('/admin/attendance/report', {
            params: { startDate, endDate },
        });
    },

    getDashboardSummary: () => {
        return api.get('/admin/dashboard/summary');
    },
};

export default adminService;
