import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import adminService from '../services/adminService';
import { FiLogOut, FiUsers, FiCalendar, FiPlus } from 'react-icons/fi';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await adminService.getAllStudents();
            const list = response.data.data || [];
            // fetch attendance percentage for each student in parallel
            const withPct = await Promise.all(
                list.map(async (stu) => {
                    try {
                        const res = await adminService.getAttendanceSummary(stu.id);
                        const pct = res.data.data ? res.data.data.attendancePercentage || 0 : 0;
                        return { ...stu, attendancePercentage: pct };
                    } catch {
                        return { ...stu, attendancePercentage: 0 };
                    }
                })
            );
            setStudents(withPct);
        } catch (err) {
            setError('Failed to fetch students');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleAddStudent = () => {
        navigate('/admin/add-student');
    };

    const handleMarkAttendance = () => {
        navigate('/admin/mark-attendance');
    };

    const handleViewAttendance = (studentId) => {
        navigate(`/admin/attendance/${studentId}`);
    };

    const handleDeleteStudent = async (studentId) => {
        if (!window.confirm('Are you sure you want to delete this student?')) return;
        try {
            await adminService.deleteStudent(studentId);
            // refresh list after delete
            fetchStudents();
        } catch (err) {
            alert('Failed to delete student');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-blue-600 text-white p-6 shadow-md">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                        <p className="text-blue-100">Welcome, {user?.fullName}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50"
                    >
                        <FiLogOut /> Logout
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto p-6">
                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <button
                        onClick={handleAddStudent}
                        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg flex items-center gap-3 font-semibold transition"
                    >
                        <FiPlus size={24} />
                        <div className="text-left">
                            <p>Add Student</p>
                            <p className="text-sm">Create new student account</p>
                        </div>
                    </button>
                    <button
                        onClick={handleMarkAttendance}
                        className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-lg flex items-center gap-3 font-semibold transition"
                    >
                        <FiCalendar size={24} />
                        <div className="text-left">
                            <p>Mark Attendance</p>
                            <p className="text-sm">Record class attendance</p>
                        </div>
                    </button>
                    <div className="bg-purple-500 text-white p-4 rounded-lg flex items-center gap-3 font-semibold">
                        <FiUsers size={24} />
                        <div className="text-left">
                            <p>Total Students</p>
                            <p className="text-2xl font-bold">{students.length}</p>
                        </div>
                    </div>
                </div>

                {/* Students List */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-800">Student List</h2>
                    </div>

                    {loading ? (
                        <div className="p-6 text-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                        </div>
                    ) : error ? (
                        <div className="p-6 text-center text-red-500">{error}</div>
                    ) : students.length === 0 ? (
                        <div className="p-6 text-center text-gray-500">No students found</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Enrollment</th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Phone</th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Attendance %</th>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {students.map((student) => (
                                        <tr key={student.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-sm text-gray-900 font-medium">{student.firstName} {student.lastName}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{student.email}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{student.enrollmentNumber}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{student.phoneNumber}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {student.attendancePercentage != null ? student.attendancePercentage + '% ' : '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                <button
                                                    onClick={() => handleViewAttendance(student.id)}
                                                    className="text-blue-600 hover:text-blue-800 font-semibold mr-4"
                                                >
                                                    View Attendance
                                                </button>
                                                <button
                                                    onClick={() => navigate(`/admin/edit-student/${student.id}`)}
                                                    className="text-yellow-600 hover:text-yellow-800 font-semibold mr-4"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteStudent(student.id)}
                                                    className="text-red-600 hover:text-red-800 font-semibold"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
