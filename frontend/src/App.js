import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import MarkAttendance from './pages/MarkAttendance';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import './styles/globals.css';

function App() {
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Admin Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={<ProtectedRoute component={AdminDashboard} requiredRole="ADMIN" />}
                    />
                    <Route
                        path="/admin/mark-attendance"
                        element={<ProtectedRoute component={MarkAttendance} requiredRole="ADMIN" />}
                    />
                    <Route
                        path="/admin/add-student"
                        element={<ProtectedRoute component={AddStudent} requiredRole="ADMIN" />}
                    />
                    <Route
                        path="/admin/edit-student/:id"
                        element={<ProtectedRoute component={EditStudent} requiredRole="ADMIN" />}
                    />

                    {/* Student Routes */}
                    <Route
                        path="/student/dashboard"
                        element={<ProtectedRoute component={StudentDashboard} requiredRole="STUDENT" />}
                    />

                    {/* Default Route */}
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
