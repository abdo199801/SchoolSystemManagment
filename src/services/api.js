// API service for connecting frontend to backend
const API_BASE_URL = process.env.NODE_ENV === 'production'
  ? 'https://your-backend-url.com' // Remove /api
  : 'http://localhost:5000'; // Remove /api

// Helper function for making API requests
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add authorization header if token exists
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
};

// Authentication API
export const authAPI = {
  login: (credentials) => apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  register: (userData) => apiRequest('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  getProfile: () => apiRequest('/api/auth/profile'),

  updateProfile: (userData) => apiRequest('/api/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(userData),
  }),
};

// Admissions API
export const admissionsAPI = {
  submitApplication: (applicationData) => apiRequest('/api/admissions', {
    method: 'POST',
    body: JSON.stringify(applicationData),
  }),

  getAdmissions: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/admissions?${queryString}`);
  },

  updateAdmissionStatus: (id, statusData) => apiRequest(`/api/admissions/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify(statusData),
  }),

  deleteAdmission: (id) => apiRequest(`/api/admissions/${id}`, {
    method: 'DELETE',
  }),
};

// Contacts API
export const contactsAPI = {
  submitContact: (contactData) => apiRequest('/api/contacts', {
    method: 'POST',
    body: JSON.stringify(contactData),
  }),

  getContacts: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/contacts?${queryString}`);
  },

  markAsRead: (id, isRead) => apiRequest(`/api/contacts/${id}/read`, {
    method: 'PUT',
    body: JSON.stringify({ isRead }),
  }),

  replyToContact: (id, replyData) => apiRequest(`/api/contacts/${id}/reply`, {
    method: 'POST',
    body: JSON.stringify(replyData),
  }),

  deleteContact: (id) => apiRequest(`/api/contacts/${id}`, {
    method: 'DELETE',
  }),
};

// Newsletter API
export const newsletterAPI = {
  subscribe: (subscriptionData) => apiRequest('/api/newsletter/subscribe', {
    method: 'POST',
    body: JSON.stringify(subscriptionData),
  }),

  unsubscribe: (unsubscriptionData) => apiRequest('/api/newsletter/unsubscribe', {
    method: 'POST',
    body: JSON.stringify(unsubscriptionData),
  }),

  getSubscribers: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/newsletter/subscribers?${queryString}`);
  },

  sendNewsletter: (newsletterData) => apiRequest('/api/newsletter/send', {
    method: 'POST',
    body: JSON.stringify(newsletterData),
  }),

  getNewsletterHistory: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/newsletter/history?${queryString}`);
  },

  deleteSubscriber: (id) => apiRequest(`/api/newsletter/subscribers/${id}`, {
    method: 'DELETE',
  }),
};

// Blog API (to be implemented)
export const blogAPI = {
  getPosts: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/blog?${queryString}`);
  },

  getPost: (id) => apiRequest(`/api/blog/${id}`),

  createPost: (postData) => apiRequest('/api/blog', {
    method: 'POST',
    body: JSON.stringify(postData),
  }),

  updatePost: (id, postData) => apiRequest(`/api/blog/${id}`, {
    method: 'PUT',
    body: JSON.stringify(postData),
  }),

  deletePost: (id) => apiRequest(`/api/blog/${id}`, {
    method: 'DELETE',
  }),
};

// Events API (to be implemented)
export const eventsAPI = {
  getEvents: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/events?${queryString}`);
  },

  getEvent: (id) => apiRequest(`/api/events/${id}`),

  createEvent: (eventData) => apiRequest('/api/events', {
    method: 'POST',
    body: JSON.stringify(eventData),
  }),

  updateEvent: (id, eventData) => apiRequest(`/api/events/${id}`, {
    method: 'PUT',
    body: JSON.stringify(eventData),
  }),

  deleteEvent: (id) => apiRequest(`/api/events/${id}`, {
    method: 'DELETE',
  }),
};

// Testimonials API (to be implemented)
export const testimonialsAPI = {
  getTestimonials: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/api/testimonials?${queryString}`);
  },

  createTestimonial: (testimonialData) => apiRequest('/api/testimonials', {
    method: 'POST',
    body: JSON.stringify(testimonialData),
  }),

  updateTestimonial: (id, testimonialData) => apiRequest(`/api/testimonials/${id}`, {
    method: 'PUT',
    body: JSON.stringify(testimonialData),
  }),

  deleteTestimonial: (id) => apiRequest(`/api/testimonials/${id}`, {
    method: 'DELETE',
  }),
};

// Admin API
export const adminAPI = {
  getStats: () => apiRequest('/api/admin/stats'),
  getContacts: () => apiRequest('/api/admin/contacts'),
  getAdmissions: () => apiRequest('/api/admin/admissions'),
  getUsers: () => apiRequest('/api/admin/users'),
  updateUser: (id, payload) => apiRequest(`/api/admin/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteUser: (id) => apiRequest(`/api/admin/users/${id}`, { method: 'DELETE' }),
};

// Health check
export const healthAPI = {
  check: () => apiRequest('/api/health'),
};

export default {
  auth: authAPI,
  admissions: admissionsAPI,
  contacts: contactsAPI,
  newsletter: newsletterAPI,
  blog: blogAPI,
  events: eventsAPI,
  admin: adminAPI,
  testimonials: testimonialsAPI,
  health: healthAPI,
};