import { apiClient } from './client'

export const chatAPI = {
    getRooms: () => apiClient.get('/chat/rooms/'),
    getMessages: (roomId: number) => apiClient.get(`/chat/rooms/${roomId}/messages/`),
    createRoom: (data: { participants: number[]; is_group?: boolean; name?: string }) =>
        apiClient.post('/chat/rooms/', data),
}
