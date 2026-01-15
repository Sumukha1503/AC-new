import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux'
import authReducer from './slices/authSlice'
import collegeReducer from './slices/collegeSlice'
import feedReducer from './slices/feedSlice'
import chatReducer from './slices/chatSlice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        college: collegeReducer,
        feed: feedReducer,
        chat: chatReducer,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
