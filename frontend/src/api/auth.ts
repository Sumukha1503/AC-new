import { apiClient } from './client'

export interface LoginCredentials {
    username: string
    password: string
}

export interface RegisterData {
    username: string
    email: string
    password: string
    first_name: string
    last_name: string
    college: number
    user_type: string
}

export const authAPI = {
    login: (credentials: LoginCredentials) =>
        apiClient.post('/accounts/login/', credentials),

    register: (data: RegisterData) =>
        apiClient.post('/accounts/register/', data),

    getProfile: () =>
        apiClient.get('/accounts/profile/'),

    refreshToken: (refresh: string) =>
        apiClient.post('/accounts/token/refresh/', { refresh }),
}
