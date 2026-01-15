import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface User {
    id: number
    username: string
    email: string
    first_name: string
    last_name: string
    college: number
    user_type: string
}

interface AuthState {
    user: User | null
    accessToken: string | null
    refreshToken: string | null
    isAuthenticated: boolean
}

const initialState: AuthState = {
    user: null,
    accessToken: localStorage.getItem('accessToken'),
    refreshToken: localStorage.getItem('refreshToken'),
    isAuthenticated: !!localStorage.getItem('accessToken'),
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (
            state,
            action: PayloadAction<{ user: User; access: string; refresh: string }>
        ) => {
            state.user = action.payload.user
            state.accessToken = action.payload.access
            state.refreshToken = action.payload.refresh
            state.isAuthenticated = true
            localStorage.setItem('accessToken', action.payload.access)
            localStorage.setItem('refreshToken', action.payload.refresh)
        },
        logout: (state) => {
            state.user = null
            state.accessToken = null
            state.refreshToken = null
            state.isAuthenticated = false
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
        },
    },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer
