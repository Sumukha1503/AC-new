import { apiClient } from './client'

export const collegesAPI = {
    getAll: () => apiClient.get('/core/colleges/'),
    getBySlug: (slug: string) => apiClient.get(`/core/colleges/${slug}/`),
}
