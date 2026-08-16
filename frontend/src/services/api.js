const API_BASE_URL = 'http://127.0.0.1:8000';

/**
 * Register a new user with username and password
 * Target endpoint: POST /signup
 * Request body: JSON { username, password }
 */
export async function registerUser(username, password) {
  const cleanUsername = username ? username.trim() : '';
  const cleanPassword = password ? password.trim() : '';

  try {
    const response = await fetch(`${API_BASE_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username: cleanUsername, password: cleanPassword }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      if (response.status === 400) {
        throw new Error(data.detail || 'Username is already registered. Please choose another username or sign in.');
      }
      if (response.status === 422) {
        throw new Error('Validation error: Please provide a valid username and password.');
      }
      throw new Error(data.detail || 'Registration failed due to a server error. Please try again.');
    }

    return data;
  } catch (err) {
    if (err.name === 'TypeError') {
      throw new Error('Backend service unavailable. Please ensure FastAPI is running at http://127.0.0.1:8000');
    }
    throw err;
  }
}

/**
 * Login user and obtain JWT access token
 * Target endpoint: POST /login
 * Request body: application/x-www-form-urlencoded (username, password)
 */
export async function loginUser(username, password) {
  const cleanUsername = username ? username.trim() : '';
  const cleanPassword = password ? password.trim() : '';

  try {
    const formData = new URLSearchParams();
    formData.append('username', cleanUsername);
    formData.append('password', cleanPassword);

    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Incorrect username or password. Please check your credentials and try again.');
      }
      if (response.status === 422) {
        throw new Error('Validation error: Please enter valid credentials.');
      }
      throw new Error(data.detail || 'Login failed due to a server error. Please try again.');
    }

    return data;
  } catch (err) {
    if (err.name === 'TypeError') {
      throw new Error('Backend service unavailable. Please ensure FastAPI is running at http://127.0.0.1:8000');
    }
    throw err;
  }
}

/**
 * Query government schemes RAG engine
 * Target endpoint: POST /query
 * Headers: Authorization: Bearer <token>
 * Request body: JSON { question, language }
 * Response: { answer: string, sources: string[] }
 */
export async function querySchemes(question, language = 'English', token) {
  if (!token) {
    throw new Error('Authentication required. Please sign in to ask Udaan.');
  }

  const cleanQuestion = question ? question.trim() : '';
  if (!cleanQuestion) {
    throw new Error('Please enter a question.');
  }

  try {
    const response = await fetch(`${API_BASE_URL}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ question: cleanQuestion, language }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Session expired or unauthorized. Please sign in again.');
      }
      if (response.status === 422) {
        throw new Error('Invalid request parameters. Please rephrase your question.');
      }
      throw new Error(data.detail || 'Failed to process scheme query. Please try again.');
    }

    return data;
  } catch (err) {
    if (err.name === 'TypeError') {
      throw new Error('Backend service unavailable. Please ensure FastAPI is running at http://127.0.0.1:8000');
    }
    throw err;
  }
}

/**
 * Check qualifying schemes based on user eligibility criteria
 * Target endpoint: POST /eligibility-check
 * Headers: Authorization: Bearer <token>
 * Request body: JSON { income, girl_age, education_level, language }
 * Response: { answer: string, sources: string[] }
 */
export async function checkEligibility(income, girl_age, education_level, language = 'English', token) {
  if (!token) {
    throw new Error('Authentication required. Please sign in to check scheme eligibility.');
  }

  try {
    const response = await fetch(`${API_BASE_URL}/eligibility-check`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        income,
        girl_age,
        education_level,
        language
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Session expired or unauthorized. Please sign in again.');
      }
      if (response.status === 422) {
        throw new Error('Please select valid values for all eligibility criteria.');
      }
      throw new Error(data.detail || 'Failed to check scheme eligibility. Please try again.');
    }

    return data;
  } catch (err) {
    if (err.name === 'TypeError') {
      throw new Error('Backend service unavailable. Please ensure FastAPI is running at http://127.0.0.1:8000');
    }
    throw err;
  }
}

/**
 * Fetch list of government scheme cards from backend
 * Target endpoint: GET /schemes
 * Response: Array of scheme objects [{ id, scheme_id, name, category, target_audience, benefit, description, tag, icon }]
 */
export async function getSchemes() {
  try {
    const response = await fetch(`${API_BASE_URL}/schemes`);
    const data = await response.json().catch(() => ([]));

    if (!response.ok) {
      throw new Error(data.detail || 'Failed to fetch government schemes.');
    }

    return data;
  } catch (err) {
    if (err.name === 'TypeError') {
      throw new Error('Backend service unavailable. Please ensure FastAPI is running at http://127.0.0.1:8000');
    }
    throw err;
  }
}



