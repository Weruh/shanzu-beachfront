const API_BASE = import.meta.env.VITE_API_BASE ?? '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data.message ?? 'Something went wrong.';
    const error = new Error(message);
    error.status = response.status;
    error.payload = data;
    throw error;
  }
  return data;
}

export const apiClient = {
  getStatus: () => request('/status'),
  getApartments: () => request('/apartments').then((res) => res.apartments),
  getApartmentGroups: () => request('/apartments/grouped').then((res) => res.groups),
  getApartmentById: (id) => request(`/apartments/${id}`).then((res) => res.apartment),
  createBooking: (payload) => request('/bookings', {
    method: 'POST',
    body: JSON.stringify(payload),
  }).then((res) => res.booking),
  listBookings: () => request('/bookings').then((res) => res.bookings),
  updateBooking: (id, payload) => request(`/bookings/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  }).then((res) => res.booking),
  login: (email, password) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }).then((res) => res.user),
  registerUser: (email, password) => request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }).then((res) => res.user),
  logout: () => request('/auth/logout', { method: 'POST' }),
};
