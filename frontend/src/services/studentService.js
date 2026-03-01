import api from './api';

const studentService = {
    getMyAttendance: (studentId) => {
        return api.get('/student/attendance', {
            params: { studentId },
        });
    },

    getMyAttendanceByDateRange: (studentId, startDate, endDate) => {
        return api.get('/student/attendance/range', {
            params: { studentId, startDate, endDate },
        });
    },

    getAttendanceSummary: (studentId) => {
        return api.get('/student/attendance/summary', {
            params: { studentId },
        });
    },

    getDashboard: (studentId) => {
        return api.get('/student/dashboard', {
            params: { studentId },
        });
    },
};

export default studentService;
