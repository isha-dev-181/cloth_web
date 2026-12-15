const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),
  getCategories: () => request('/categories'),
  getFabrics: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'all') qs.set('category', params.category);
    if (params.composition && params.composition !== 'all') qs.set('composition', params.composition);
    if (params.search) qs.set('search', params.search);
    if (params.featured) qs.set('featured', 'true');
    const query = qs.toString();
    return request(`/fabrics${query ? `?${query}` : ''}`);
  },
  submitInquiry: (payload) =>
    request('/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getInquiries: (status = 'all') =>
    request(`/inquiries${status && status !== 'all' ? `?status=${status}` : ''}`),
  updateInquiryStatus: (id, status) =>
    request(`/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};
