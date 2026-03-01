import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../services/authService';
import { isValidEmail, isValidPassword } from '../utils/helpers';
import { FiMail, FiLock, FiUser, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phoneNumber: '',
        enrollmentNumber: '',
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.firstName) newErrors.firstName = 'First name is required';
        if (!formData.lastName) newErrors.lastName = 'Last name is required';
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!isValidEmail(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (!isValidPassword(formData.password)) {
            newErrors.password = 'Password must be at least 6 characters';
        }
        if (!formData.enrollmentNumber) newErrors.enrollmentNumber = 'Enrollment number is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        try {
            const response = await authService.register(
                formData.firstName,
                formData.lastName,
                formData.email,
                formData.password,
                formData.phoneNumber,
                formData.enrollmentNumber
            );
            const { data } = response.data;
            authService.setUser(data, data.token);
            navigate('/student/dashboard');
        } catch (error) {
            setErrors({ submit: error.response?.data?.message || 'Registration failed' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Register</h1>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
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
                                placeholder="Enter first name"
                                className="w-full outline-none"
                            />
                        </div>
                        {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                    </div>

                    <div className="mb-3">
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
                                placeholder="Enter last name"
                                className="w-full outline-none"
                            />
                        </div>
                        {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                    </div>

                    <div className="mb-3">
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
                                placeholder="Enter email"
                                className="w-full outline-none"
                            />
                        </div>
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="block text-gray-700 font-semibold mb-2">
                            Password
                        </label>
                        <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                            <FiLock className="text-gray-500 mr-2" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter password"
                                className="w-full outline-none flex-1"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-gray-500"
                            >
                                {showPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                        </div>
                        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="phoneNumber" className="block text-gray-700 font-semibold mb-2">
                            Phone Number (Optional)
                        </label>
                        <div className="flex items-center border-2 border-gray-300 rounded-lg px-3 py-2">
                            <FiPhone className="text-gray-500 mr-2" />
                            <input
                                type="tel"
                                id="phoneNumber"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                className="w-full outline-none"
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label htmlFor="enrollmentNumber" className="block text-gray-700 font-semibold mb-2">
                            Enrollment Number
                        </label>
                        <input
                            type="text"
                            id="enrollmentNumber"
                            name="enrollmentNumber"
                            value={formData.enrollmentNumber}
                            onChange={handleChange}
                            placeholder="Enter enrollment number"
                            className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 outline-none"
                        />
                        {errors.enrollmentNumber && <p className="text-red-500 text-sm mt-1">{errors.enrollmentNumber}</p>}
                    </div>

                    {errors.submit && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                            {errors.submit}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200 disabled:opacity-50"
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-gray-600">Already have an account? <Link to="/login" className="text-blue-500 hover:underline font-semibold">Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
