import { apiRequest } from './api.js'

export function createOrder(order) {
  return apiRequest('/orders', { method: 'POST', body: JSON.stringify(order) })
}

export function getOrders() {
  return apiRequest('/orders')
}
