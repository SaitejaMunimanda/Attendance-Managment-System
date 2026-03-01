import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import adminService from '../services/adminService';
import { FiArrowLeft, FiCheckCircle, FiX } from 'react-icons/fi';

const MarkAttendance = () => {
    const navigate = useNavigate();
    const { logout } = useContext(AuthContext);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendance, setAttendance] = useState({});

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await adminService.getAllStudents();
            const studentsList = response.data.data || [];
            setStudents(studentsList);
            
            // Initialize attendance state
            const attendanceMap = {};
            studentsList.forEach(student => {
                attendanceMap[student.id] = 'PRESENT';
            });
            setAttendance(attendanceMap);
        } catch (err) {
            setError('Failed to fetch students');
        } finally {
            setLoading(false);
        }
    };

    const handleAttendanceChange = (studentId, status) => {
        setAttendance({ ...attendance, [studentId]: status });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            setError('');
            for (const [studentId, status] of Object.entries(attendance)) {
                await adminService.markAttendance({
                    studentId: parseInt(studentId),
                    attendanceDate: selectedDate,
                    status,
                    remarks: '',
                });
            }
            alert('Attendance marked successfully!');
            navigate('/admin/dashboard');
        } catch (err) {
            const errorMsg = err.response?.data?.message || err.message || 'Failed to mark attendance';
            console.error('Error marking attendance:', err);
            setError(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-4xl mx-auto">
                <button
                    onClick={() => navigate('/admin/dashboard')}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 font-semibold"
                >
                    <FiArrowLeft /> Back to Dashboard
                </button>

                <div className="bg-white rounded-lg shadow-md p-6">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">Mark Attendance</h1>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-6">
                            <label htmlFor="attendanceDate" className="block text-gray-700 font-semibold mb-2">
                                Attendance Date
                            </label>
                            <input
                                type="date"
                                id="attendanceDate"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 outline-none"
                            />
                        </div>

                        {error && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                                {error}
                            </div>
                        )}

                        {loading ? (
                            <div className="text-center">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                            </div>
                        ) : (
                            <div className="border border-gray-300 rounded-lg overflow-hidden">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Student Name</th>
                                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Enrollment</th>
                                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {students.map((student) => (
                                            <tr key={student.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{student.firstName} {student.lastName}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{student.enrollmentNumber}</td>
                                                <td className="px-6 py-4 text-sm">
                                                    <div className="flex gap-4">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleAttendanceChange(student.id, 'PRESENT')}
                                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${
                                                                attendance[student.id] === 'PRESENT'
                                                                    ? 'bg-green-500 text-white'
                                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                            }`}
                                                        >
                                                            <FiCheckCircle /> Present
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleAttendanceChange(student.id, 'ABSENT')}
                                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${
                                                                attendance[student.id] === 'ABSENT'
                                                                    ? 'bg-red-500 text-white'
                                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                            }`}
                                                        >
                                                            <FiX /> Absent
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <div className="mt-6 flex gap-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200 disabled:opacity-50"
                            >
                                Save Attendance
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/admin/dashboard')}
                                className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MarkAttendance;
