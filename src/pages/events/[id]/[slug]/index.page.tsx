import React from 'react'
import { IOpenGraphDataItem } from '@/components/_meta'
import { EventsItemComponent } from '../../components/EventsItemComponent/EventsItemComponent'
import { getEventById, IEvent } from '@/api/events'

interface IProps {
    eventItem: IEvent
}

function EventsItem({ eventItem }: IProps) {
    return <EventsItemComponent eventItem={eventItem} />
}

export default EventsItem

// This gets called on every request
export async function getServerSideProps(context: { params: { id: string } }) {
    try {
        const eventItem = await getEventById(Number(context.params.id))

        const openGraphData: IOpenGraphDataItem[] = [
            {
                name: 'description',
                content: eventItem.subtitle || '',
            },
            { property: 'og:title', content: eventItem.title || '' },
            { property: 'og:description', content: eventItem.subtitle || '' },
            { property: 'og:image', content: eventItem.cover || '' },
        ]

        return {
            props: {
                openGraphData,
                eventItem,
            },
        }
    } catch (error) {
        console.error('Error fetching data:', error)

        return {
            props: {
                openGraphData: [],
                eventItem: null,
            },
        }
    }
}

// export async function getServerSideProps() {
//   const events = (await getNewsEvents()) || []
//   return {
//     props: { events: events.sort((a, b) => (a.startAt < b.startAt ? 1 : -1)) },
//   }
// }
