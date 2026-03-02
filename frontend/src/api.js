import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const auth = {
    login: (credentials) => api.post('/auth/signin', credentials),
    register: (userData) => api.post('/auth/signup', userData),
    resetPassword: (resetData) => api.post('/auth/reset-password', resetData),
};

export const expenses = {
    getAll: () => api.get('/expenses'),
    getById: (id) => api.get(`/expenses/${id}`),
    create: (data) => api.post('/expenses', data),
    update: (id, data) => api.put(`/expenses/${id}`, data),
    delete: (id) => api.delete(`/expenses/${id}`),
    exportPdf: () => api.get('/expenses/export/pdf', { responseType: 'blob' }),
    exportExcel: () => api.get('/expenses/export/excel', { responseType: 'blob' }),
};

export const categories = {
    getAll: () => api.get('/categories'),
    create: (data) => api.post('/categories', data),
};

export const user = {
    getProfile: () => api.get('/user/profile'),
    updateProfile: (data) => api.put('/user/profile', data),
    changePassword: (data) => api.put('/user/password', data),
    deleteAccount: () => api.delete('/user/account'),
    uploadAvatar: (formData) => api.post('/user/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    updateCurrency: (currency) => api.put('/user/currency', { currency }),
};

export const budgets = {
    getAll: () => api.get('/budgets'),
    save: (data) => api.post('/budgets', data),
    delete: (id) => api.delete(`/budgets/${id}`),
};

export const income = {
    getCurrent: (month = null) => api.get('/income/current', { params: month ? { month } : {} }),
    getAll: () => api.get('/income'),
    saveCurrent: (data) => api.post('/income/current', data),
};

export const currencies = {
    getAll: () => api.get('/currencies'),
    getByCode: (code) => api.get(`/currencies/${code}`),
};

export default api;
