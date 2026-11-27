const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach backend server on port 8080. Please make sure the Spring Boot server is running.');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.error || `Request failed (${response.status})`);
  }

  return data;
}

export function registerUser({ fullName, email, password }) {
  return request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ fullName, email, password }),
  });
}

export function loginUser({ email, password }) {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function resetUserPassword({ email, newPassword }) {
  return request('/api/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({ email, newPassword }),
  });
}

export function fetchUserResume(userId) {
  return request(`/api/resumes/user/${encodeURIComponent(userId)}`);
}

export function saveUserResume(payload) {
  return request('/api/resumes', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
