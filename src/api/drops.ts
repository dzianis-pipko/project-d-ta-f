import axios from 'axios'
import { Artist, Curator } from '@/api/authors'
/* import { defaultDropColor } from '@/const/defaults' */
import { IObjectWithMetadata } from '@/utils/metadata'

interface Press {
    id: number
    previewImg: string
    text: string
    textZh: string
    link: string
}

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
    artistName?: string
    status: string
    release_date: string
}

export interface RentToken {
    token: Token
    id: number
    price: string
    metaCid: string
    owner: string
    minted: number
}

interface FAQ {
    title: string
    titleZh: string
    text: string
    textZh: string
    id: number
}

export interface Drop extends IObjectWithMetadata {
    id: number
    name: string
    previewImg?: string
    previewVideo?: string
    startAt: number
    count: number
    curator: Curator
    artists: Artist[]
    color?: string
    tokens: Token[]
    about: string
    aboutZh: string
    note: string
    noteZh: string
    presses: Press[]
    faq: FAQ[]
}

export interface DropWithLink extends Drop {
    link: string
}

export interface FutureDropResponse extends IObjectWithMetadata {
    id: 4
    startAt: number
    name: string
    curator: Curator
    artists: Artist[]
    previewImg: string
    previewVideo: string
    count: number
    tokens: Token[]
}

// api placeholders
export const getCuratorsSelectionTokens = async () => {
    try {
        const response = await axios.get<Token[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/tokens?in-curator-section=true`,
        )
        return {
            tokens: response.data,
            interactive: response.data[0],
        }
    } catch (error) {
        console.error('Error fetching curators selection tokens:', error)
        return {
            tokens: [],
            interactive: null,
        }
    }
}

export const getFutureDrops = async () => {
    const response = await axios.get<FutureDropResponse[]>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/collections`,
    )

    return response.data
}

export const getDrops = async (): Promise<Drop[]> => {
    const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/collections`,
    )

    return response.data
}

export const getCurrentDropById = async (): Promise<Drop> => {
    const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/collections`,
    )
    return response.data
}

export const getCurrentDropBySlug = async (slug: string): Promise<Drop> => {
    const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/drop/slug`,
        {
            slug,
        },
    )
    return response.data
}

export const getFutureDropById = async (): Promise<Drop> => {
    const response = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/collections`,
    )
    return response.data
}

/* const formatDrop = (drop: Drop): Drop => {
    if (!drop.color) {
        drop.color = defaultDropColor
    }
    return drop
}
 */
