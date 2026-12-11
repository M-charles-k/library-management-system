
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

async function spaceRequest(endpoint, token, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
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

export function getSpaces(token) {
  return spaceRequest('/spaces', token)
}

export function createBooking(bookingData, token) {
  return spaceRequest('/bookings', token, {
    method: 'POST',
    body: JSON.stringify(bookingData),
  })
}
