import { apiRequest } from './api.js'

export function getCategories() {
    return apiRequest('/api/categories')
}

export function getCategoryBySlug(slug) {
    return apiRequest(`/api/categories/${encodeURIComponent(slug)}`)
}