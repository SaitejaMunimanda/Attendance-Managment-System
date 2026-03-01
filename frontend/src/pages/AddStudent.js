import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import adminService from '../services/adminService';
import { FiArrowLeft, FiUser, FiMail, FiPhone } from 'react-icons/fi';

const AddStudent = () => {
    const navigate = useNavigate();
    const { logout } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phoneNumber: '',
        enrollmentNumber: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await adminService.addStudent(formData);
            alert('Student added successfully!');
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add student');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-2xl mx-auto">
                <button
                    onClick={() => navigate('/admin/dashboard')}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 font-semibold"
                >
                    <FiArrowLeft /> Back to Dashboard
                </button>

                <div className="bg-white rounded-lg shadow-md p-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">Add New Student</h1>

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label htmlFor="firstName" className="block text-gray-700 font-semibold mb-2">
                                    First Name
                                </label>
                                <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                                    <FiUser className="text-gray-500 mr-2" />
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        required
                                        className="w-full outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="lastName" className="block text-gray-700 font-semibold mb-2">
                                    Last Name
                                </label>
                                <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                                    <FiUser className="text-gray-500 mr-2" />
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                        className="w-full outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                                Email
                            </label>
                            <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                                <FiMail className="text-gray-500 mr-2" />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full outline-none"
                                />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label htmlFor="password" className="block text-gray-700 font-semibold mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 outline-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div>
                                <label htmlFor="phoneNumber" className="block text-gray-700 font-semibold mb-2">
                                    Phone Number
                                </label>
                                <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                                    <FiPhone className="text-gray-500 mr-2" />
                                    <input
                                        type="tel"
                                        id="phoneNumber"
                                        name="phoneNumber"
                                        value={formData.phoneNumber}
                                        onChange={handleChange}
                                        className="w-full outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="enrollmentNumber" className="block text-gray-700 font-semibold mb-2">
                                    Enrollment Number
                                </label>
                                <input
                                    type="text"
                                    id="enrollmentNumber"
                                    name="enrollmentNumber"
                                    value={formData.enrollmentNumber}
                                    onChange={handleChange}
                                    required
                                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200 disabled:opacity-50"
                            >
                                {loading ? 'Adding...' : 'Add Student'}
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

export default AddStudent;
