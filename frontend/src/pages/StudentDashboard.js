import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import studentService from '../services/studentService';
import { Pie, Bar } from 'react-chartjs-2';
import { FiLogOut, FiCalendar, FiPercent } from 'react-icons/fi';

// register required chart.js components to avoid "arc not registered" error
import {
    Chart as ChartJS,
    ArcElement,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const StudentDashboard = () => {
    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);
    const [summary, setSummary] = useState(null);
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [chartType, setChartType] = useState('pie');

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [summaryResponse, attendanceResponse] = await Promise.all([
                studentService.getAttendanceSummary(user.userId),
                studentService.getMyAttendance(user.userId),
            ]);
            setSummary(summaryResponse.data.data);
            setAttendance(attendanceResponse.data.data || []);
        } catch (err) {
            setError('Failed to fetch dashboard data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?.userId) {
            fetchDashboardData();
        }
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const pieChartData = summary ? {
        labels: ['Present', 'Absent'],
        datasets: [
            {
                data: [summary.presentCount, summary.absentCount],
                backgroundColor: ['#10B981', '#EF4444'],
                borderColor: ['#059669', '#DC2626'],
                borderWidth: 2,
            },
        ],
    } : null;

    const barChartData = summary ? {
        labels: ['Total Classes', 'Present', 'Absent'],
        datasets: [
            {
                label: 'Count',
                data: [summary.totalClasses, summary.presentCount, summary.absentCount],
                backgroundColor: ['#3B82F6', '#10B981', '#EF4444'],
                borderColor: ['#1D4ED8', '#059669', '#DC2626'],
                borderWidth: 2,
            },
        ],
    } : null;

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-green-600 text-white p-6 shadow-md">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">My Dashboard</h1>
                        <p className="text-green-100">Welcome, {user?.fullName}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-white text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-green-50"
                    >
                        <FiLogOut /> Logout
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto p-6">
                {loading ? (
                    <div className="flex items-center justify-center min-h-96">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
                    </div>
                ) : error ? (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                        {error}
                    </div>
                ) : summary ? (
                    <>
                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-600 text-sm">Total Classes</p>
                                        <p className="text-3xl font-bold text-gray-800">{summary.totalClasses}</p>
                                    </div>
                                    <FiCalendar size={32} className="text-blue-500" />
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-600 text-sm">Present</p>
                                        <p className="text-3xl font-bold text-green-600">{summary.presentCount}</p>
                                    </div>
                                    <div className="text-green-500 text-4xl">✓</div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-600 text-sm">Absent</p>
                                        <p className="text-3xl font-bold text-red-600">{summary.absentCount}</p>
                                    </div>
                                    <div className="text-red-500 text-4xl">✗</div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-600 text-sm">Attendance %</p>
                                        <p className="text-3xl font-bold text-purple-600">{summary.attendancePercentage.toFixed(2)}%</p>
                                    </div>
                                    <FiPercent size={32} className="text-purple-500" />
                                </div>
                            </div>
                        </div>

                        {/* Student Info */}
                        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Student Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-gray-600 text-sm">Full Name</p>
                                    <p className="text-lg font-semibold text-gray-800">{summary.studentName}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm">Enrollment Number</p>
                                    <p className="text-lg font-semibold text-gray-800">{summary.enrollmentNumber}</p>
                                </div>
                            </div>
                        </div>

                        {/* Charts */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                            {/* Chart Type Toggle */}
                            <div className="flex gap-4 mb-4 lg:col-span-2">
                                <button
                                    onClick={() => setChartType('pie')}
                                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                                        chartType === 'pie'
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                                    }`}
                                >
                                    Pie Chart
                                </button>
                                <button
                                    onClick={() => setChartType('bar')}
                                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                                        chartType === 'bar'
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                                    }`}
                                >
                                    Bar Chart
                                </button>
                            </div>

                            {chartType === 'pie' && pieChartData && (
                                <div className="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
                                    <h2 className="text-xl font-bold text-gray-800 mb-4">Attendance Distribution</h2>
                                    <div className="flex justify-center">
                                        <div style={{ width: '300px', height: '300px' }}>
                                            <Pie data={pieChartData} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {chartType === 'bar' && barChartData && (
                                <div className="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
                                    <h2 className="text-xl font-bold text-gray-800 mb-4">Attendance Statistics</h2>
                                    <div style={{ height: '400px' }}>
                                        <Bar data={barChartData} options={{ maintainAspectRatio: false }} />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Recent Attendance */}
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            <div className="p-6 border-b border-gray-200">
                                <h2 className="text-2xl font-bold text-gray-800">Recent Attendance</h2>
                            </div>
                            {attendance.length === 0 ? (
                                <div className="p-6 text-center text-gray-500">No attendance records found</div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Remarks</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {attendance.slice(0, 10).map((record, index) => (
                                                <tr key={index} className="hover:bg-gray-50">
                                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                                                        {new Date(record.attendanceDate).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-4 text-sm">
                                                        <span
                                                            className={`px-3 py-1 rounded-full text-white font-semibold ${
                                                                record.status === 'PRESENT'
                                                                    ? 'bg-green-500'
                                                                    : 'bg-red-500'
                                                            }`}
                                                        >
                                                            {record.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{record.remarks || '-'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </>
                ) : null}
            </main>
        </div>
    );
};

export default StudentDashboard;
