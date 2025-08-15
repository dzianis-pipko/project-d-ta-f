import axios from 'axios'
import { IObjectWithMetadata } from '@/utils/metadata'
import { News } from './news'
import { CollectionTokens } from './collections'

export const getCurators = async (): Promise<Person[]> => {
    try {
        const response = await axios.get<Person[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/curators`,
        )
        return response.data
    } catch (error) {
        console.error('Failed to fetch curators:', error)
        return []
    }
}

export const getCuratorById = async (id: string): Promise<Person | null> => {
    try {
        const response = await axios.get<Person>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/curators/${Number(id)}`,
        )
        return response.data
    } catch (error) {
        console.error(`Failed to fetch curator with id: `, error)
        return null
    }
}

export const searchByCurators = async (query: string): Promise<Person[]> => {
    try {
        const response = await axios.get<Person[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/curators?name=${query}`,
        )
        return response.data
    } catch (error) {
        console.error(`Failed to search curators with query:`, error)
        return []
    }
}

export const getArtists = async (): Promise<Artist[]> => {
    try {
        const response = await axios.get<Artist[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/artists`,
        )
        return response.data
    } catch (error) {
        console.error('Failed to fetch artists:', error)
        return []
    }
}

export const getArtistById = async (id: string): Promise<Artist | null> => {
    try {
        const response = await axios.get<Artist>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/artists/${Number(id)}`,
        )

        return response.data
    } catch (error) {
        console.error(`Failed to fetch artist with id:`, error)
        return null
    }
}

export const searchByArtists = async (query: string): Promise<Artist[]> => {
    try {
        const response = await axios.get<Artist[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/artists?name=${query}`,
        )
        return response.data
    } catch (error) {
        console.error(`Failed to search artists with query:`, error)
        return []
    }
}

export const getCollectionsByArtistID = async (
    id: string,
): Promise<CollectionTokens[]> => {
    try {
        const response = await axios.get<{ data: CollectionTokens[] }>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/collections?artist=${Number(id)}`,
        )
        return response.data.data
    } catch (error) {
        console.error(`Failed to fetch collections for artist with id:`, error)
        return []
    }
}

export interface Person extends IObjectWithMetadata {
    name: string
    nameZh: string
    avatar: string
    avatarBig: string
    avatarBigVideo: string
    id: number
    bio: string
    bioZh: string
    position: string
    positionZh: string
    // only for artists
    surname: string
    surnameZh: string
}

export interface Curator extends Person {
    coverImage: string
    coverVideo: string
    shortBio: string
    shortBioZh: string
    exhibitionsSolo: string
    exhibitionsGroup: string
    exhibitionsArtResidencies: string
    exhibitionsAwards: string
    exhibitionsPublications: string
    exhibitionsCollaborations: string
    exhibitionsFellowship: string
    artists: Artist[]
    news: News[]
}

export interface Artist extends Person {
    wallet: string
    address721: string
    address1155: string
    address721Rent: string
    symbol: string
    contractName721: string
    contractName1155: string
    contractName721Rent: string
    signer: string
    operator: string
    exhibitionsSolo: string
    exhibitionsGroup: string
    exhibitionsArtResidencies: string
    exhibitionsAwards: string
    exhibitionsPublications: string
    exhibitionsCollaborations: string
    exhibitionsFellowship: string
    news: News[]
}
