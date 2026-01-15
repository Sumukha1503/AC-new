import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface College {
    id: number
    name: string
    slug: string
    domain: string
    logo?: string
}

interface CollegeState {
    currentCollege: College | null
    colleges: College[]
}

const initialState: CollegeState = {
    currentCollege: null,
    colleges: [],
}

const collegeSlice = createSlice({
    name: 'college',
    initialState,
    reducers: {
        setCurrentCollege: (state, action: PayloadAction<College>) => {
            state.currentCollege = action.payload
        },
        setColleges: (state, action: PayloadAction<College[]>) => {
            state.colleges = action.payload
        },
    },
})

export const { setCurrentCollege, setColleges } = collegeSlice.actions
export default collegeSlice.reducer
