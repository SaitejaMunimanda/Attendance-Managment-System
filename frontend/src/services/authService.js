import api from './api';

const authService = {
    login: (email, password) => {
        return api.post('/auth/login', { email, password });
    },

    register: (firstName, lastName, email, password, phoneNumber, enrollmentNumber) => {
        return api.post('/auth/register/student', {
            firstName,
            lastName,
            email,
            password,
            phoneNumber,
            enrollmentNumber,
        });
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    setUser: (user, token) => {
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', token);
    },

    isAuthenticated: () => {
        return localStorage.getItem('token') !== null;
    },

    getRole: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user).role : null;
    },
};

export default authService;
