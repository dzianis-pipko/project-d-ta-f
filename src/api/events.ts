import axios from 'axios'
import { IObjectWithMetadata } from '@/utils/metadata'
import { Artist, Curator } from './authors'
import { Token } from './drops'
import { News } from './news'

export interface IEventsTag extends Record<string, string | number> {
    id: number
    en: string
}

// export interface IEventsStatus extends Record<string, string | number> {
//   id: number
//   events_status: string
// }

export interface IArtwork {
    id: number
    artwork: string
}

interface IEventAdditionalMember {
    id: number
    avatar: string
    name: string
    position: string
    event_id: number
}

export interface IEvent extends IObjectWithMetadata {
    id: number
    title: string
    subtitle: string
    cover: string
    cover_caption: string
    city: string
    location: string
    date_from: string
    date_to: string
    admission: string
    main_event: false
    text: string
    author: string
    press_contact: string
    artists: Artist[]
    curators: Curator[]
    tokens: Token[]
    news: News[]
    artworks: IArtwork[]
    event_additional_members: IEventAdditionalMember[]
    tags: IEventsTag[]
    status: ''
    is_main_event: boolean
    days_off: string[]
}

export const getEvents = async () => {
    try {
        const response = await axios.get<IEvent[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/events`,
        )
        return response.data
    } catch (error) {
        console.error('Error fetching events:', error)
        throw error
    }
}

export const getEventById = async (id: number): Promise<IEvent> => {
    try {
        const response = await axios.get<IEvent>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/events/${id}`,
        )
        return response.data
    } catch (error) {
        console.error(`Error fetching event by ${id}:`, error)
        throw error
    }
}

export const getAllEventsTags = async () => {
    try {
        const response = await axios.get<IEventsTag[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/event-tags`,
        )
        return response.data
    } catch (error) {
        console.error('Error fetching events tags:', error)
        throw error
    }
}

export const getEventsTagById = async (id: number) => {
    try {
        const response = await axios.get<IEventsTag>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/event-tags/${id}`,
        )
        return response.data
    } catch (error) {
        console.error(`Error fetching event tags by ${id}:`, error)
        throw error
    }
}
