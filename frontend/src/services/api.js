const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Helper for HTTP requests with credentials and JSON headers
 */
async function apiRequest(endpoint, method = 'GET', body = null, token = null) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
    credentials: 'include',
  };

  if (body && method !== 'GET') {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const message = data.message || data.detail || `Request failed with status ${response.status}`;
      const error = new Error(message);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (err) {
    if (err.name === 'TypeError') {
      throw new Error(`Backend service unavailable. Please ensure Node.js API is running at ${API_BASE_URL}`);
    }
    throw err;
  }
}

/**
 * Register a new user with username and password
 * POST /auth/signup
 */
export async function registerUser(username, password) {
  const cleanUsername = username ? username.trim() : '';
  const cleanPassword = password ? password.trim() : '';
  return await apiRequest('/auth/signup', 'POST', { username: cleanUsername, password: cleanPassword });
}

/**
 * Login user and obtain JWT access token (sets HTTP-only cookie)
 * POST /auth/login
 */
export async function loginUser(username, password) {
  const cleanUsername = username ? username.trim() : '';
  const cleanPassword = password ? password.trim() : '';
  return await apiRequest('/auth/login', 'POST', { username: cleanUsername, password: cleanPassword });
}

/**
 * Logout user (invalidates JWT and clears cookie)
 * POST /auth/logout
 */
export async function logoutUser(token) {
  return await apiRequest('/auth/logout', 'POST', null, token);
}

/**
 * Fetch authenticated user info
 * GET /auth/me
 */
export async function getCurrentUser(token) {
  return await apiRequest('/auth/me', 'GET', null, token);
}

/**
 * Query government schemes RAG engine
 * POST /query
 */
export async function querySchemes(question, language = 'English', token) {
  const cleanQuestion = question ? question.trim() : '';
  if (!cleanQuestion) {
    throw new Error('Please enter a question.');
  }
  return await apiRequest('/query', 'POST', { question: cleanQuestion, language }, token);
}

/**
 * Check qualifying schemes based on user eligibility criteria
 * POST /eligibility-check
 */
export async function checkEligibility(income, girl_age, education_level, language = 'English', token) {
  return await apiRequest(
    '/eligibility-check',
    'POST',
    {
      income,
      girlAge: girl_age,
      educationLevel: education_level,
      language,
    },
    token
  );
}

/**
 * Find scholarships based on Class 10 / Class 12 marksheet details
 * POST /marksheet-check
 */
export async function checkMarksheetScholarships(
  { classLevel, percentage, board, stream, income, state, language = 'English' },
  token
) {
  return await apiRequest(
    '/marksheet-check',
    'POST',
    { classLevel, percentage, board, stream, income, state, language },
    token
  );
}

/**
 * Fetch list of government scheme cards from backend
 * GET /schemes
 */
export async function getSchemes() {
  return await apiRequest('/schemes', 'GET');
}

/**
 * Fetch query history for current user
 * GET /history
 */
export async function getQueryHistory(token) {
  return await apiRequest('/history', 'GET', null, token);
}
