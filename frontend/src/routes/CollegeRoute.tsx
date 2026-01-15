import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAppSelector } from '@/store'

interface CollegeRouteProps {
    children: React.ReactNode
}

export const CollegeRoute = ({ children }: CollegeRouteProps) => {
    const location = useLocation()
    const { currentCollege } = useAppSelector((state) => state.college)

    // Tenant-aware routing logic
    useEffect(() => {
        // Extract college slug from subdomain or path
        const hostname = window.location.hostname
        const parts = hostname.split('.')

        if (parts.length > 2) {
            const collegeSlug = parts[0]
            // Load college data based on slug
            console.log('College slug:', collegeSlug)
        }
    }, [location])

    if (!currentCollege) {
        return <Navigate to="/select-college" replace />
    }

    return <>{children}</>
}
