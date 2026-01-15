import { useAppSelector } from '@/store'

export const useCollege = () => {
    const { currentCollege, colleges } = useAppSelector((state) => state.college)

    return {
        currentCollege,
        colleges,
    }
}
