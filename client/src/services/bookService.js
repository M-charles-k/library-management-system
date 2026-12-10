
const API_URL = import.meta.env.VITE_API_URL

async function apiRequest(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`)

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`

    try {
      const error = await response.json()
      message = Array.isArray(error.message)
        ? error.message.join(', ')
        : error.message || message
    } catch {
      // Keep the original error message if the response isn't JSON.
    }

    throw new Error(message)
  }

  return response.json()
}

export function getGenres() {
  return apiRequest('/genres')
}

export function getBooks({ genreId, search, page = 1, limit = 10 } = {}) {
  const params = new URLSearchParams()

  if (genreId) params.set('genreId', genreId)
  if (search) params.set('search', search)

  params.set('page', page)
  params.set('limit', limit)

  return apiRequest(`/books?${params.toString()}`)
}

export function getBookById(id) {
  return apiRequest(`/books/${id}`)
}
