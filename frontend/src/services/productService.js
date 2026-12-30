import { apiRequest } from './api.js'

export function getProducts() {
  return apiRequest('/api/products')
}

export function getFeaturedProducts() {
  return apiRequest('/api/products/featured')
}

export function getProduct(productId) {
  return apiRequest(`/api/products/${encodeURIComponent(productId)}`)
}

export function getProductBySlug(slug) {
  return apiRequest(`/api/products/slug/${encodeURIComponent(slug)}`)
}

export function getProductsByCategory(categorySlug) {
  return apiRequest(`/api/products/category/${encodeURIComponent(categorySlug)}`)
}
