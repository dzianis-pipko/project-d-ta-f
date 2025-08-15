import axios from 'axios'
import { Artist, Curator } from '@/api/authors'
import { IObjectWithMetadata } from '@/utils/metadata'

export interface Token extends IObjectWithMetadata {
    id: number
    previewImg: string
    tokenID: number
    artist: Artist
    curator: Curator
    name: string
    nameZh: string
    note: string
    noteZh: string
    address: string
    type: string
    price: string
    details: string
    detailsZh: string
    editions: number
    previewVideo: string
    sold: number
    originalURL: string
    owner: string
    owners: string[]
    imgCid: string
    videoCid: string
    metaCid: string
    toRent: number
    rentTokenID: number
    dropID?: number
    siteURL: string
    homePage?: boolean
    featuredWork?: boolean
    aspectRatio?: string
    inCuratorSection?: boolean
    status: string
    release_date: string
}

interface TokensResponse {
    data: Token[]
}

export const getTokensByArtistID = async (
    id: string,
): Promise<TokensResponse> => {
    try {
        const response = await axios.get<TokensResponse>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/tokens?artist=${Number(id)}`,
        )
        return response.data
    } catch (error) {
        console.error('Failed to fetch artists:', error)
        return { data: [] }
    }
}
