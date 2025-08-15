import axios from 'axios'
import { CollectionTokens } from './collections'

interface Artist {
    id: number
    name: string
    surname: string
    bio: string
    wallet: string
    address721: string
    address1155: string
    address721Rent: string
    contractName721: string
    contractName1155: string
    contractName721Rent: string
    symbol: string
    position: string
    signer: string
    operator: string
    avatar: string
    exhibitionsSolo: string
    exhibitionsGroup: string
    exhibitionsArtResidencies: string
    exhibitionsAwards: string
    exhibitionsPublications: string
    exhibitionsCollaborations: string
    exhibitionsFellowship: string
    news: any[]
    seoTitle: string
    seoDescription: string
    seoKeywords: string
    slug: string
    ogImg: string
}

interface Curator {
    id: number
    name: string
    avatar: string
    position: string
    bio: string
    coverImage: string
    coverVideo: string
    exhibitionsSolo: string
    exhibitionsGroup: string
    exhibitionsArtResidencies: string
    exhibitionsAwards: string
    exhibitionsPublications: string
    exhibitionsCollaborations: string
    exhibitionsFellowship: string
    artists: any[]
    news: any[]
    seoTitle: string
    seoDescription: string
    seoKeywords: string
    slug: string
    ogImg: string
}

interface News {
    id: number
    start_at: string
    title: string
    subtitle: string
    cover_image: string
    cover_subtitle: string
    author: string
    is_displayed: boolean
    is_main_article: boolean
    text: string
    news_item_tags: any[]
    artists: any[]
    curators: any[]
    read_more: string
    related_articles: any[]
    seoTitle: string
    seoDescription: string
    seoKeywords: string
    slug: string
    ogImg: string
}

export interface ICollection {
    id: number
    date: string
    image: string
    title: string
    about: string
    statement: string
    artists: Artist[]
    curators: Curator[]
    tokens: CollectionTokens[]
    news: News[]
    token_count: number
    collectors_count: number
    sales_amount: number
    blockchain_address: string
    floor_price: number
    blockchain: string
}

export const getCollection = async (id: number) => {
    const response = await axios.get<ICollection>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/collections/${id}`,
    )
    return response.data
}

export const getCollectionTokens = async (id: number) => {
    const response = await axios.get<{ data: ICollection }>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tokens?collection=${id}`,
    )
    return response.data.data
}

export const getCollectionFilters = async (id: number) => {
    const response = await axios.get<ICollection>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/collections/${id}/filters`,
    )
    return response.data
}
