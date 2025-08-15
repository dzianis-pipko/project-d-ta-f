import axios from 'axios'

export interface HeroSlide {
    previewImg?: string
    previewVideo?: string
    headline: string
    subline: string
    buttonText: string
    buttonUrl: string
    display: boolean
}

export const getHeroSlides: () => Promise<HeroSlide[]> = async () => {
    try {
        const response = await axios.get<HeroSlide[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/main-heroes`,
        )
        return response.data.filter((slide) => slide.display === true)
    } catch (error) {
        console.error('Failed to fetch hero slides:', error)
        return []
    }
}

export interface Partner {
    id: number
    previewImg: string
    text: string
    textZh: string
    link: string
}

export const getPartners: () => Promise<Partner[]> = async () => {
    const response = await axios.get<Partner[]>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/main-presses`,
    )
    return response.data.filter((p) => !!p.previewImg)
}

export interface CitySlide {
    id: number
    previewImg: string
    previewVideo: string
    headline: string
    subline: string
    place: number
    main: boolean
    city: string
    main_active: boolean
}

export const getCitySlides = async () => {
    try {
        const response = await axios.get<CitySlide[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/main-clubs`,
        )
        return response.data
    } catch (error) {
        console.error('Failed to fetch city slides:', error)
        return null
    }
}

export const getBanner = async () => {
    try {
        const response = await axios.get<Banner[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/collectors-club/banner`,
        )
        return response.data
    } catch (error) {
        console.error('Error fetching banner:', error)
        throw error
    }
}

export interface Banner {
    main_title: string
    media: string
    sub_title: string
}

export const getCenterSlider = async () => {
    try {
        const response = await axios.get<CenterSlide[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/collectors-club/sliders`,
        )
        return response.data
    } catch (error) {
        console.error('Error fetching center slider:', error)
        throw error
    }
}

export interface CenterSlide {
    id: number
    main_title: string
    sub_title: string
    interval: number
}

export const getToken = async (id: number) => {
    try {
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/token`,
            { id: Number(id) },
        )
        return response.data
    } catch (error) {
        console.error('Error fetching token:', error)
        throw error
    }
}
