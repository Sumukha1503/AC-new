import { apiClient } from './client'

export const connectionsAPI = {
    getAll: () => apiClient.get('/connections/'),
    create: (data: { receiver: number; message?: string }) =>
        apiClient.post('/connections/', data),
    accept: (id: number) => apiClient.post(`/connections/${id}/accept/`),
    reject: (id: number) => apiClient.post(`/connections/${id}/reject/`),
}
