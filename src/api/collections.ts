import axios from 'axios'
import { Artist } from './authors'

export interface CollectionsArtist {
    name: string
    id: number
}

export interface CollectionTokens {
    id: number
    image: string
    artists: CollectionsArtist[]
    name: string
    type: string
    editions: number
    tokens_count: number
    title: string
    sold: number
    price: string
    slug: string
    previewImg: string
    floor_price: number
    address: string
    note: string
    details: string
    release_date: string
    status: string
    about: string
    artist: Artist
}

export interface FiltersResponse {
    attributes: string[]
    currency: string[]
    edition: string[]
    genre: string[]
    media: string[]
    'price-max': string[]
    'price-min': string[]
    status: string[]
}

export interface CollectionsFetchResult {
    data: CollectionTokens[]
    meta: {
        has_next: boolean
        has_prev: boolean
        page: number
        page_size: number
        timestamp: number
        total: number
    }
}

export const getCollections = async (params: string) => {
    const response = await axios.get<{ data: CollectionTokens[] }>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/collections${params}`,
    )

    return {
        data: response.data.data,
    }
}

export const getFilters = async () => {
    const response = await axios.get<{ data: FiltersResponse }>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/collections/filters`,
    )

    return response.data.data
}
