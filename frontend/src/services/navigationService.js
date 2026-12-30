import { apiRequest } from './api'

export function getNavigation() {
    return apiRequest('/api/navigation')
}