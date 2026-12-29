import { apiRequest } from './api.js'

export function getProducts() {
  return apiRequest('/products')
}

export function getProduct(productId) {
  return apiRequest(`/products/${encodeURIComponent(productId)}`)
}
