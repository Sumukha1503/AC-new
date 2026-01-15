import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Post {
    id: number
    author: any
    content: string
    image?: string
    likes_count: number
    comments_count: number
    is_liked: boolean
    created_at: string
}

interface FeedState {
    posts: Post[]
    loading: boolean
}

const initialState: FeedState = {
    posts: [],
    loading: false,
}

const feedSlice = createSlice({
    name: 'feed',
    initialState,
    reducers: {
        setPosts: (state, action: PayloadAction<Post[]>) => {
            state.posts = action.payload
        },
        addPost: (state, action: PayloadAction<Post>) => {
            state.posts.unshift(action.payload)
        },
        updatePost: (state, action: PayloadAction<Post>) => {
            const index = state.posts.findIndex((p) => p.id === action.payload.id)
            if (index !== -1) {
                state.posts[index] = action.payload
            }
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload
        },
    },
})

export const { setPosts, addPost, updatePost, setLoading } = feedSlice.actions
export default feedSlice.reducer
