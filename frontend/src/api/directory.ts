import { apiClient } from './client'

export const directoryAPI = {
    getAlumni: (params?: any) => apiClient.get('/directory/alumni/', { params }),
    getStudents: (params?: any) => apiClient.get('/directory/students/', { params }),
    getAlumniById: (id: number) => apiClient.get(`/directory/alumni/${id}/`),
    getStudentById: (id: number) => apiClient.get(`/directory/students/${id}/`),
}
