export interface User {
    id: number
    username: string
    email: string
    first_name: string
    last_name: string
    college: number
    college_name: string
    user_type: string
    profile_picture?: string
    bio?: string
    phone?: string
    graduation_year?: number
    department?: string
    current_company?: string
    current_position?: string
    location?: string
    linkedin_url?: string
    github_url?: string
    is_verified: boolean
    created_at: string
}

export interface College {
    id: number
    name: string
    slug: string
    domain: string
    logo?: string
    description?: string
    website?: string
    is_active: boolean
}

export interface Post {
    id: number
    author: User
    content: string
    image?: string
    likes_count: number
    comments_count: number
    is_liked: boolean
    created_at: string
    updated_at: string
}

export interface Connection {
    id: number
    sender: User
    receiver: User
    status: 'pending' | 'accepted' | 'rejected'
    message?: string
    created_at: string
}

export interface ChatRoom {
    id: number
    participants: User[]
    is_group: boolean
    name?: string
    created_at: string
    updated_at: string
}

export interface Message {
    id: number
    room: number
    sender: User
    content: string
    is_read: boolean
    created_at: string
}

export interface Job {
    id: number
    posted_by: User
    title: string
    company: string
    location: string
    job_type: 'full-time' | 'part-time' | 'internship' | 'contract'
    description: string
    requirements: string
    salary_range?: string
    application_url?: string
    is_active: boolean
    deadline?: string
    created_at: string
}
