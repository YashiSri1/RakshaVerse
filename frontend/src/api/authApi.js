import { apiRequest } from './client';

export function registerApi({ name, email, password, phone }) {
  return apiRequest('/api/auth/register', {
    method: 'POST',
    auth: false,
    body: { name, email, password, phone },
  });
}

export function loginApi({ email, password }) {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    auth: false,
    body: { email, password },
  });
}

export function logoutApi() {
  return apiRequest('/api/auth/logout', {
    method: 'POST',
    auth: true,
  });
}

export function forgotPasswordApi({ email }) {
  return apiRequest('/api/auth/forgot-password', {
    method: 'POST',
    auth: false,
    body: { email },
  });
}

export function resetPasswordApi({ token, newPassword, confirmPassword }) {
  return apiRequest('/api/auth/reset-password', {
    method: 'POST',
    auth: false,
    body: { token, newPassword, confirmPassword },
  });
}

export function getMyProfileApi() {
  return apiRequest('/api/users/me', {
    method: 'GET',
    auth: true,
  });
}

export function updateMyProfileApi({ name, phone, campusName, hostelBlock, emergencyNote }) {
  return apiRequest('/api/users/me', {
    method: 'PUT',
    auth: true,
    body: { name, phone, campusName, hostelBlock, emergencyNote },
  });
}

export function changePasswordApi({ currentPassword, newPassword, confirmPassword }) {
  return apiRequest('/api/users/me/password', {
    method: 'PUT',
    auth: true,
    body: { currentPassword, newPassword, confirmPassword },
  });
}
