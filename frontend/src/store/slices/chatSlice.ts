import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Message {
    id: number
    sender: any
    content: string
    is_read: boolean
    created_at: string
}

interface ChatRoom {
    id: number
    participants: any[]
    is_group: boolean
    name?: string
    last_message?: Message
}

interface ChatState {
    rooms: ChatRoom[]
    currentRoom: ChatRoom | null
    messages: Message[]
}

const initialState: ChatState = {
    rooms: [],
    currentRoom: null,
    messages: [],
}

const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        setRooms: (state, action: PayloadAction<ChatRoom[]>) => {
            state.rooms = action.payload
        },
        setCurrentRoom: (state, action: PayloadAction<ChatRoom | null>) => {
            state.currentRoom = action.payload
        },
        setMessages: (state, action: PayloadAction<Message[]>) => {
            state.messages = action.payload
        },
        addMessage: (state, action: PayloadAction<Message>) => {
            state.messages.push(action.payload)
        },
    },
})

export const { setRooms, setCurrentRoom, setMessages, addMessage } = chatSlice.actions
export default chatSlice.reducer
