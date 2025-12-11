const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const token = localStorage.getItem('auth_token');
  
  const config = {
    headers: { 
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
    ...options,
  };

  const response = await fetch(url, config);
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }
  return response.json();
}

// Auth API
export const authApi = {
  studentLogin: (student_id, password) => 
    request('/auth/student/login', { method: 'POST', body: JSON.stringify({ student_id, password }) }),
  staffLogin: (staff_id, password) => 
    request('/auth/staff/login', { method: 'POST', body: JSON.stringify({ staff_id, password }) }),
  getCurrentUser: () => request('/auth/me'),
};

// Programs API
export const programsApi = {
  getAll: () => request('/programs'),
  getById: (id) => request(`/programs/${id}`),
  create: (data) => request('/programs', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/programs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/programs/${id}`, { method: 'DELETE' }),
};

// Units API
export const unitsApi = {
  getAll: () => request('/units'),
  getBySchool: (school) => request(`/units/school/${school}`),
  getById: (id) => request(`/units/${id}`),
  create: (data) => request('/units', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/units/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/units/${id}`, { method: 'DELETE' }),
};

// Students API
export const studentsApi = {
  getAll: () => request('/students'),
  getById: (id) => request(`/students/${id}`),
  getUnits: (id) => request(`/students/${id}/units`),
  create: (data) => request('/students', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/students/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/students/${id}`, { method: 'DELETE' }),
};

// Staff API
export const staffApi = {
  getAll: () => request('/staff'),
  getById: (id) => request(`/staff/${id}`),
  create: (data) => request('/staff', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/staff/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/staff/${id}`, { method: 'DELETE' }),
};

// Announcements API
export const announcementsApi = {
  getAll: () => request('/announcements'),
  getById: (id) => request(`/announcements/${id}`),
  create: (data) => request('/announcements', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/announcements/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/announcements/${id}`, { method: 'DELETE' }),
};

// News API
export const newsApi = {
  getAll: () => request('/news'),
  getById: (id) => request(`/news/${id}`),
  create: (data) => request('/news', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/news/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/news/${id}`, { method: 'DELETE' }),
};

// Library API
export const libraryApi = {
  getBooks: () => request('/library/books'),
  getBookById: (id) => request(`/library/books/${id}`),
  createBook: (data) => request('/library/books', { method: 'POST', body: JSON.stringify(data) }),
  updateBook: (id, data) => request(`/library/books/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteBook: (id) => request(`/library/books/${id}`, { method: 'DELETE' }),
  getBorrowings: (studentId) => request(`/library/borrowings/student/${studentId}`),
  borrowBook: (data) => request('/library/borrow', { method: 'POST', body: JSON.stringify(data) }),
  returnBook: (borrowingId) => request(`/library/return/${borrowingId}`, { method: 'POST' }),
  renewBook: (borrowingId) => request(`/library/renew/${borrowingId}`, { method: 'POST' }),
};

// Calendar API
export const calendarApi = {
  getAll: () => request('/calendar'),
  getBySemester: (semester) => request(`/calendar/semester/${semester}`),
  getById: (id) => request(`/calendar/${id}`),
  create: (data) => request('/calendar', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/calendar/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/calendar/${id}`, { method: 'DELETE' }),
};

// Applications API
export const applicationsApi = {
  getAll: (status) => request(`/applications${status ? `?status=${status}` : ''}`),
  getById: (id) => request(`/applications/${id}`),
  checkStatus: (appNumber) => request(`/applications/status/${appNumber}`),
  submit: (data) => request('/applications', { method: 'POST', body: JSON.stringify(data) }),
  updateStatus: (id, data) => request(`/applications/${id}/status`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id) => request(`/applications/${id}`, { method: 'DELETE' }),
  getStats: () => request('/applications/stats/summary'),
};

// Health check
export const healthCheck = () => request('/health');
