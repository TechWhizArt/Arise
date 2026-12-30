const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

export async function apiRequest(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`)

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }

  return response.json()
}