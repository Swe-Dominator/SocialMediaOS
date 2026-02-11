const BASE = '/api';

async function request(path, options = {}) {
    const token = localStorage.getItem('smos_token');
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(`${BASE}${path}`, { ...options, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
}

const api = {
    // Auth
    login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
    register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
    me: () => request('/auth/me'),

    // Dashboard
    dashboard: () => request('/dashboard'),

    // Social Accounts
    getAccounts: () => request('/social-accounts'),
    createAccount: (body) => request('/social-accounts', { method: 'POST', body: JSON.stringify(body) }),
    updateAccount: (id, body) => request(`/social-accounts/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteAccount: (id) => request(`/social-accounts/${id}`, { method: 'DELETE' }),

    // Posts
    getPosts: (params) => request(`/posts?${new URLSearchParams(params || {})}`),
    createPost: (body) => request('/posts', { method: 'POST', body: JSON.stringify(body) }),
    updatePost: (id, body) => request(`/posts/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    publishPost: (id) => request(`/posts/${id}/publish`, { method: 'POST' }),
    deletePost: (id) => request(`/posts/${id}`, { method: 'DELETE' }),

    // Leads
    getLeads: (params) => request(`/leads?${new URLSearchParams(params || {})}`),
    getLead: (id) => request(`/leads/${id}`),
    createLead: (body) => request('/leads', { method: 'POST', body: JSON.stringify(body) }),
    updateLead: (id, body) => request(`/leads/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteLead: (id) => request(`/leads/${id}`, { method: 'DELETE' }),

    // Pipelines
    getPipelines: () => request('/pipelines'),
    createPipeline: (body) => request('/pipelines', { method: 'POST', body: JSON.stringify(body) }),
    createDeal: (body) => request('/pipelines/deals', { method: 'POST', body: JSON.stringify(body) }),
    updateDeal: (id, body) => request(`/pipelines/deals/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteDeal: (id) => request(`/pipelines/deals/${id}`, { method: 'DELETE' }),

    // Landing Pages
    getPages: () => request('/landing-pages'),
    getPage: (id) => request(`/landing-pages/${id}`),
    createPage: (body) => request('/landing-pages', { method: 'POST', body: JSON.stringify(body) }),
    updatePage: (id, body) => request(`/landing-pages/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deletePage: (id) => request(`/landing-pages/${id}`, { method: 'DELETE' }),

    // Affiliate Links
    getLinks: () => request('/affiliate-links'),
    createLink: (body) => request('/affiliate-links', { method: 'POST', body: JSON.stringify(body) }),
    updateLink: (id, body) => request(`/affiliate-links/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteLink: (id) => request(`/affiliate-links/${id}`, { method: 'DELETE' }),

    // Bridge Pages
    getBridgePages: () => request('/bridge-pages'),
    createBridgePage: (body) => request('/bridge-pages', { method: 'POST', body: JSON.stringify(body) }),
    updateBridgePage: (id, body) => request(`/bridge-pages/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteBridgePage: (id) => request(`/bridge-pages/${id}`, { method: 'DELETE' }),

    // Compliance
    getRules: () => request('/compliance/rules'),
    createRule: (body) => request('/compliance/rules', { method: 'POST', body: JSON.stringify(body) }),
    scanContent: (body) => request('/compliance/scan', { method: 'POST', body: JSON.stringify(body) }),
    deleteRule: (id) => request(`/compliance/rules/${id}`, { method: 'DELETE' }),

    // Analytics
    getAnalyticsSummary: () => request('/analytics/summary'),
    getAnalyticsEvents: (params) => request(`/analytics/events?${new URLSearchParams(params || {})}`),
};

export default api;
