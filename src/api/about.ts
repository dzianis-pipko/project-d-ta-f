import axios from 'axios'

export interface IAboutVideoBanner {
    id: number
    name: string
    previewVideo: string
    previewImg: string
}

export const getAboutVideoBanner = async () => {
    try {
        const response = await axios.get<IAboutVideoBanner>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/about/video`,
        )
        return response.data
    } catch (error) {
        console.error('Error fetching about video banner:', error)
        throw error
    }
}
