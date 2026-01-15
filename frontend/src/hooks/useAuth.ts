import { useAppSelector } from '@/store'

export const useAuth = () => {
    const { user, isAuthenticated } = useAppSelector((state) => state.auth)

    return {
        user,
        isAuthenticated,
    }
}
