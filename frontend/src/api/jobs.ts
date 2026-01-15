import { apiClient } from './client'

export const jobsAPI = {
    getAll: (params?: any) => apiClient.get('/jobs/postings/', { params }),
    getById: (id: number) => apiClient.get(`/jobs/postings/${id}/`),
    create: (data: any) => apiClient.post('/jobs/postings/', data),
    apply: (data: FormData) => apiClient.post('/jobs/applications/', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }),
    getMyApplications: () => apiClient.get('/jobs/applications/'),
}
