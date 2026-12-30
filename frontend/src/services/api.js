// API Service Layer for Wisdom Academy Football
const API_BASE = '/api'; // Uses Vite proxy to backend

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  };

  // Add auth token if available
  const token = localStorage.getItem('waf_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, config);

  // Handle 401 - token expired/invalid
  if (response.status === 401) {
    localStorage.removeItem('waf_token');
    localStorage.removeItem('waf_user');
    if (window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new ApiError(
      data.message || 'Request failed',
      response.status,
      data
    );
  }

  return data;
}

export const api = {
  // Auth
  auth: {
    login: (email, password) => request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    }),
    logout: () => {
      localStorage.removeItem('waf_token');
      localStorage.removeItem('waf_user');
    },
    getToken: () => localStorage.getItem('waf_token'),
    setToken: (token) => localStorage.setItem('waf_token', token),
    getUser: () => JSON.parse(localStorage.getItem('waf_user') || 'null'),
    setUser: (user) => localStorage.setItem('waf_user', JSON.stringify(user)),
    isAuthenticated: () => !!localStorage.getItem('waf_token')
  },

  // Public News
  news: {
    getAll: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/news${query ? `?${query}` : ''}`);
    },
    getBySlug: (slug) => request(`/news/${slug}`),
    getCategories: () => request('/news/categories')
  },

  // Public Events
  events: {
    getAll: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/events${query ? `?${query}` : ''}`);
    },
    getById: (id) => request(`/events/${id}`)
  },

  // Registrations
  registrations: {
    create: (data) => request('/registrations', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

    // Admin only
    getAll: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/registrations${query ? `?${query}` : ''}`);
    },
    update: (id, data) => request(`/registrations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    })
  },

  // Admin Users
  users: {
    getAll: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/users${query ? `?${query}` : ''}`);
    },
    getById: (id) => request(`/users/${id}`),
    create: (data) => request('/users', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    update: (id, data) => request(`/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    }),
    delete: (id) => request(`/users/${id}`, {
      method: 'DELETE'
    })
  },

  // Admin News
  admin: {
    news: {
      getAll: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return request(`/news/admin${query ? `?${query}` : ''}`);
      },
      create: (data) => request('/news', {
        method: 'POST',
        body: JSON.stringify(data)
      }),
      update: (id, data) => request(`/news/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data)
      }),
      delete: (id) => request(`/news/${id}`, {
        method: 'DELETE'
      })
    },

    events: {
      getAll: (params = {}) => {
        const query = new URLSearchParams(params).toString();
        return request(`/events/admin${query ? `?${query}` : ''}`);
      },
      create: (data) => request('/events', {
        method: 'POST',
        body: JSON.stringify(data)
      }),
      update: (id, data) => request(`/events/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data)
      }),
      delete: (id) => request(`/events/${id}`, {
        method: 'DELETE'
      })
    }
  }
};

export { ApiError };