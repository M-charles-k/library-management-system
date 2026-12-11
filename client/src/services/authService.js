
const API_URL = import.meta.env.VITE_API_URL

async function authRequest(endpoint, payload) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const message = Array.isArray(data.message)
      ? data.message.join(', ')
      : data.message || `Request failed with status ${response.status}`

    throw new Error(message)
  }

  return data
}

export function registerUser({ name, email, password }) {
  return authRequest('/auth/register', {
    name,
    email,
    password,
  })
}

export function loginUser({ email, password }) {
  return authRequest('/auth/login', {
    email,
    password,
  })
}
