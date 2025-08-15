import axios from 'axios'

export interface IAdvisors {
    id: number
    title: string
    speciality: string
    description: string
    previewImg: string
}

export const getAdvisors = async () => {
    try {
        const response = await axios.get<IAdvisors[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/advisors`,
        )
        return response.data
    } catch (error) {
        console.error('Error fetching advisors:', error)
        throw error
    }
}
