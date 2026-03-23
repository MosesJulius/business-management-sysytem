// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth services
export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  changePassword: (data) => api.post('/auth/change-password', data),
  logout: () => api.post('/auth/logout'),
};

// User services
export const userService = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  deactivate: (id) => api.delete(`/users/${id}`),
};

// Product services
export const productService = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  getBySku: (sku) => api.get(`/products/sku/${sku}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  search: (query) => api.get(`/products/search?q=${query}`),
  getLowStock: () => api.get('/products/low-stock'),
  getInventoryValue: () => api.get('/products/inventory-value'),
};

// Sales services
export const saleService = {
  getAll: () => api.get('/sales'),
  getById: (id) => api.get(`/sales/${id}`),
  getByNumber: (number) => api.get(`/sales/number/${number}`),
  create: (data) => api.post('/sales', data),
  updateStatus: (id, status) => api.put(`/sales/${id}/status?status=${status}`),
  processPayment: (id, amount, method) => api.post(`/sales/${id}/payment?amount=${amount}&paymentMethod=${method}`),
  cancel: (id) => api.post(`/sales/${id}/cancel`),
  getByDateRange: (startDate, endDate) => api.get(`/sales/date-range?startDate=${startDate}&endDate=${endDate}`),
  getSummary: (startDate, endDate) => api.get(`/sales/summary?startDate=${startDate}&endDate=${endDate}`),
};

// Inventory services
export const inventoryService = {
  getStockSummary: () => api.get('/inventory/stock-summary'),
  getLowStockAlerts: () => api.get('/inventory/low-stock-alerts'),
  getStockMovements: (productId) => api.get(`/inventory/movements/product/${productId}`),
  createStockAdjustment: (data) => api.post('/inventory/adjustments', data),
  approveStockAdjustment: (adjustmentId) => api.post(`/inventory/adjustments/${adjustmentId}/approve`),
};

// Purchase services
export const purchaseService = {
  createOrder: (data) => api.post('/purchases/orders', data),
  receiveGoods: (id, data) => api.post(`/purchases/orders/${id}/receive`, data),
  getAll: () => api.get('/purchases/orders'),
  getById: (id) => api.get(`/purchases/orders/${id}`),
};

// Expense services
export const expenseService = {
  create: (data) => api.post('/expenses', data),
  approve: (id) => api.post(`/expenses/${id}/approve`),
  getAll: () => api.get('/expenses'),
  getSummary: (startDate, endDate) => api.get(`/expenses/summary?startDate=${startDate}&endDate=${endDate}`),
};

// Payroll services
export const payrollService = {
  process: (periodId) => api.post(`/payroll/periods/${periodId}/process`),
  approve: (periodId) => api.post(`/payroll/periods/${periodId}/approve`),
  getPeriod: (periodId) => api.get(`/payroll/periods/${periodId}`),
  getAllPeriods: () => api.get('/payroll/periods'),
};

// Report services
export const reportService = {
  getProfitLoss: (startDate, endDate) => api.get(`/reports/profit-loss?startDate=${startDate}&endDate=${endDate}`),
  getBalanceSheet: (date) => api.get(`/reports/balance-sheet?date=${date}`),
  getCashFlow: (startDate, endDate) => api.get(`/reports/cash-flow?startDate=${startDate}&endDate=${endDate}`),
};

// Asset services
export const assetService = {
  create: (data) => api.post('/assets', data),
  getAll: () => api.get('/assets'),
  getDepreciation: (assetId) => api.get(`/assets/depreciation/${assetId}`),
};

// Bank services
export const bankService = {
  startReconciliation: (data) => api.post('/bank-reconciliation/start', data),
  reconcileTransaction: (reconciliationId, transactionId, isReconciled) => 
    api.post(`/bank-reconciliation/${reconciliationId}/reconcile?transactionId=${transactionId}&isReconciled=${isReconciled}`),
  completeReconciliation: (reconciliationId) => api.post(`/bank-reconciliation/${reconciliationId}/complete`),
};

export default api;