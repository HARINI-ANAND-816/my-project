const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getHeaders = (token) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// Auth services
export const authService = {
  signup: async (data) => {
    const res = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  login: async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },

  forgotPassword: async (email) => {
    const res = await fetch(`${API_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email }),
    });
    return res.json();
  },

  resetPassword: async (token, password) => {
    const res = await fetch(`${API_URL}/auth/reset-password`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ token, password }),
    });
    return res.json();
  },
};

// User services
export const userService = {
  getProfile: async (token) => {
    const res = await fetch(`${API_URL}/users/profile`, {
      headers: getHeaders(token),
    });
    return res.json();
  },

  updateProfile: async (token, data) => {
    const res = await fetch(`${API_URL}/users/profile`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  changePassword: async (token, currentPassword, newPassword) => {
    const res = await fetch(`${API_URL}/users/change-password`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    return res.json();
  },
};

// Doctor services
export const doctorService = {
  getAllDoctors: async () => {
    const res = await fetch(`${API_URL}/doctors`);
    return res.json();
  },

  getDoctorById: async (id) => {
    const res = await fetch(`${API_URL}/doctors/${id}`);
    return res.json();
  },
};

// Booking services
export const bookingService = {
  createBooking: async (token, data) => {
    const res = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  getTodayBookings: async () => {
    const res = await fetch(`${API_URL}/bookings/today`);
    return res.json();
  },

  getStats: async () => {
    const res = await fetch(`${API_URL}/bookings/stats`);
    return res.json();
  },
};

// Blood group services
export const bloodGroupService = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/blood-groups`);
    return res.json();
  },
};

// Technology services
export const technologyService = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/technologies`);
    return res.json();
  },
};

// Patient services
export const patientService = {
  addPatient: async (data) => {
    const res = await fetch(`${API_URL}/patients`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  getAllPatients: async () => {
    const res = await fetch(`${API_URL}/patients`);
    return res.json();
  },

  getTodayPatients: async () => {
    const res = await fetch(`${API_URL}/patients/today`);
    return res.json();
  },

  search: async (query) => {
    const res = await fetch(`${API_URL}/patients/search?${query}`);
    return res.json();
  },

  getStats: async () => {
    const res = await fetch(`${API_URL}/patients/stats`);
    return res.json();
  },
};
