import axios from 'axios'
import { IObjectWithMetadata } from '@/utils/metadata'

/* interface Tag extends Record<string, string | number> {
  id: number
  en: string
  zh: string
}
 */

export interface News extends IObjectWithMetadata {
    id: number
    title: string
    subtitle: string
    cover_image: string
    cover_subtitle: string
    author: string
    is_displayed: boolean
    is_main_article: boolean
    text: string
    news_item_tags: {
        id: number
        en: string
    }[]
    seoTitle: string
    seoDescription: string
    seoKeywords: string
    start_at: string
    slug: string
    ogImg: string
    read_more: string
    related_articles: News[]
}

export const getNews = async (): Promise<News[]> => {
    const response = await axios.get<News[]>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/news-items`,
    )

    return response.data
}

export const getNewsEvents = async (): Promise<News[]> => {
    const response = await axios.get<News[]>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/news-item/events`,
    )

    return response.data
}

export const getNewsById = async (id: number): Promise<News> => {
    const response = await axios.get<News>(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/news-items/${id}`,
    )

    return response.data
}
