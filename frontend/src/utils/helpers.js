export const isValidEmail = (email) => {
    // allow the special admin username (simple login) or a normal email address
    if (email === 'admin') return true;
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

export const isValidPassword = (password) => {
    // allow the short default admin password "admin" (5 chars) or >=6 for others
    if (password === 'admin') return true;
    return password.length >= 6;
};

export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

export const calculateAttendancePercentage = (present, total) => {
    if (total === 0) return 0;
    return Math.round((present / total) * 100 * 100) / 100;
};
