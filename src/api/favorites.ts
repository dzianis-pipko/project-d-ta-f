import axios from 'axios'
import { appStore } from '@/stores/AppStore'

export const addToFavorites = async (tokenId: number): Promise<void> => {
    try {
        await axios.put(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/tokens/${tokenId}/favorite`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${appStore.token}`,
                },
            },
        )
    } catch (error) {
        console.error('Error adding to favorites:', error)
        throw error
    }
}

export const removeFromFavorites = async (tokenId: number): Promise<void> => {
    try {
        await axios.delete(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/tokens/${tokenId}/favorite`,
            {
                headers: {
                    Authorization: `Bearer ${appStore.token}`,
                },
            },
        )
    } catch (error) {
        console.error('Error removing from favorites:', error)
        throw error
    }
}
