export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
export const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws'

export const USER_TYPES = {
    STUDENT: 'student',
    ALUMNI: 'alumni',
    ADMIN: 'admin',
} as const

export const JOB_TYPES = {
    FULL_TIME: 'full-time',
    PART_TIME: 'part-time',
    INTERNSHIP: 'internship',
    CONTRACT: 'contract',
} as const

export const CONNECTION_STATUS = {
    PENDING: 'pending',
    ACCEPTED: 'accepted',
    REJECTED: 'rejected',
} as const
