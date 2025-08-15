import axios from 'axios'
import { CollectionTokens } from './collections'
import { Artist, Curator } from './authors'

export interface TokenFiltersResponse {
    data: {
        artist: Artist[]
        curator: Curator[]
        currency: string[]
        edition: string[]
        genre: string[]
        'in-curator-section': boolean[]
        media: string[]
        'price-max': number[]
        'price-min': number[]
        status: string[]
    }
    meta: {
        timestamp: number
    }
}

export interface FavoriteFilters {
    artist?: string[]
    curator?: string[]
}

export const getFavorites = async (
    token: string,
    filters?: FavoriteFilters,
): Promise<CollectionTokens[]> => {
    try {
        const params = new URLSearchParams()

        if (filters?.artist?.length) {
            filters.artist.forEach((id) => params.append('artist', id))
        }
        if (filters?.curator?.length) {
            filters.curator.forEach((id) => params.append('curator', id))
        }

        const response = await axios.get<{ data: CollectionTokens[] }>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/tokens/favorite${params.toString() ? `?${params.toString()}` : ''}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            },
        )
        return response.data.data
    } catch (error) {
        console.error('Error fetching favorites:', error)
        throw error
    }
}

export const getTokens = async (token: string): Promise<CollectionTokens[]> => {
    try {
        const response = await axios.get<CollectionTokens[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/tokens`,
            {
                headers: { Authorization: `Bearer ${token}` },
            },
        )
        return response.data
    } catch (error) {
        console.error('Error fetching tokens:', error)
        throw error
    }
}

export const getSales = async (token: string): Promise<CollectionTokens[]> => {
    try {
        const response = await axios.get<CollectionTokens[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/tokens/on-sale`,
            { headers: { Authorization: `Bearer ${token}` } },
        )
        return response.data
    } catch (error) {
        console.error('Error fetching sales:', error)
        throw error
    }
}

export const getFilters = async (): Promise<TokenFiltersResponse> => {
    try {
        const response = await axios.get<TokenFiltersResponse>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tokens/filters`,
        )
        return response.data
    } catch (error) {
        console.error('Error fetching filters:', error)
        throw error
    }
}
