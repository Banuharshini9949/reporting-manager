// src/api.js
import axios from 'axios';

// set BASE_URL to your backend
const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://localhost:7299/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: false
});

// endpoints used by the frontend (match your controllers)
export const getRequestsByManager = (managerId) =>
  api.get(`/ReportingManager/${managerId}/requests`).then(r => r.data);

export const getSummary = (managerId) =>
  api.get(`/ReportingManager/${managerId}/summary`).then(r => r.data);

export const approveRequest = (requestId) =>
  api.post(`/ReportingManager/${requestId}/approve`).then(r => r.data);

export const rejectRequest = (requestId) =>
  api.post(`/ReportingManager/${requestId}/reject`).then(r => r.data);

export default api;
