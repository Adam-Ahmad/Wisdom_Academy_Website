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

  const response = await fetch(url, config);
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
  // Public News
  news: {
    getAll: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return request(`/news${query ? `?${query}` : ''}`);
    },
    getBySlug: (slug) => request(`/news/slug/${slug}`)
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
    })
  }
};

export { ApiError };