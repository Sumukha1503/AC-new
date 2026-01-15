import { apiClient } from './client'

export const postsAPI = {
    getAll: (params?: any) => apiClient.get('/posts/', { params }),
    create: (data: FormData) => apiClient.post('/posts/', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }),
    like: (id: number) => apiClient.post(`/posts/${id}/like/`),
    unlike: (id: number) => apiClient.post(`/posts/${id}/unlike/`),
    getComments: (id: number) => apiClient.get(`/posts/${id}/comments/`),
    addComment: (id: number, content: string) =>
        apiClient.post(`/posts/${id}/comments/`, { content }),
}
