// ===================== frontend/src/api/leaveApi.js =====================
import axios from 'axios';

const API_BASE = 'http://localhost:8080/api/leaves'; // Backend base URL

// Apply leave for an employee
export const applyLeave = (empId, leave) => {
  return axios.post(`${API_BASE}/apply/${empId}`, leave);
};

// Get all leaves of an employee
export const getEmployeeLeaves = (empId) => {
  return axios.get(`${API_BASE}/employee/${empId}`);
};

// Get all pending leaves (for manager)
export const getPendingLeaves = () => {
  return axios.get(`${API_BASE}/pending`);
};

// Approve a leave request (manager action)
export const approveLeave = (leaveId) => {
  return axios.put(`${API_BASE}/approve/${leaveId}`);
};

// Reject a leave request (manager action)
export const rejectLeave = (leaveId) => {
  return axios.put(`${API_BASE}/reject/${leaveId}`);
};

export const loginEmployee = (email, password) =>
  axios.get(`http://localhost:8080/api/employees/login`, {
    params: { email, password }
  });
