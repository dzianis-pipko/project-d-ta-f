import { ListActivity, MintActivity, Sale, Transfer } from '@/assets'
import Test from '@/assets/images/test-icon.png'
import ActivityImage01 from '@/assets/artwork/activityImg-01.jpg'
import ActivityImage02 from '@/assets/artwork/activityImg-02.jpg'
import ActivityImage04 from '@/assets/artwork/activityImg-04.jpg'
import ActivityImage05 from '@/assets/artwork/activityImg-05.jpg'

export const tabs = [
    {
        id: 1,
        title: 'Overview',
    },
    {
        id: 2,
        title: 'Artworks',
    },
    //TODO Activity progressssssssss..............
    // {
    //     id: 3,
    //     title: 'ACTIVITY',
    // },
]

export const overviewList = [
    {
        id: 1,
        title: 'ABOUT THE COLLECTION',
        description: [
            {
                text: 'In The Neogene Collection Alper Derinboğaz continues his research exploring 3D generation techniques by compiling geographical data through generative AI and transforming it using algorithmic modelling tools. This collection reminds us that humankind exists on the Earth just for a singular moment of its history. However, a limited perception of temporality by humans poses a significant threat to their existence, within the realms of architectural and geographical issues. ',
            },
        ],
    },
    {
        id: 2,
        title: 'CURATORIAL STATEMENT',
        description: [
            {
                text: 'In The Neogene Collection Alper Derinboğaz continues his research exploring 3D generation techniques by compiling geographical data through generative AI and transforming it using algorithmic modelling tools. This collection reminds us that humankind exists on the Earth just for a singular moment of its history. However, a limited perception of temporality by humans poses a significant threat to their existence, within the realms of architectural and geographical issues.  The Neogene Collection consists of 3D artefacts, generated based on simulations of geological formations from a very distant past using Data Morphosis methodology. ',
            },
            {
                text: 'The collection aims to transfer the geological time markers of our planet into a digital archive, as the continuity of our existence is more and more debatable with the emergence of AI technologies and environmental threats.  Each artefact in the collection has a unique pairing of generated 3D forms and earth-based material qualities.  The first release of the collection features the White Mass series, re-morphed from bismuth — a mineral that has been present since the formation of the Earth and changes with time.',
            },
        ],
    },
]

export const royalties = [
    {
        title: 'Primary Sale',
        list: [
            {
                title: 'Artist',
                quantity: '85%',
            },
            {
                title: 'TAEX',
                quantity: '15%',
            },
        ],
    },
    {
        title: 'Secondary Sale',
        list: [
            {
                title: 'Artist',
                quantity: '5%',
            },
            {
                title: 'TAEX',
                quantity: '5%',
            },
        ],
    },
]

export const activityList = [
    {
        id: 1,
        title: 'EternalEchoes.eth',
        date: 'May 15, 2024 09:23',
        statusIcon: <Sale />,
        statusText: 'Sale',
        img: Test,
        price: '1.2 ETH',
    },
    {
        id: 2,
        title: 'QuantumQuest.nft',
        date: 'June 3, 2024 14:57',
        statusIcon: <Transfer />,
        statusText: 'Transfer',
        img: Test,
        price: '0.5 ETH',
    },
    {
        id: 3,
        title: 'CelestialHarmony.io',
        date: 'July 21, 2024 20:11',
        statusIcon: <Sale />,
        statusText: 'Sale',
        img: Test,
        price: '2.3 ETH',
    },
    {
        id: 4,
        title: 'NebulaNomad.com',
        date: 'August 9, 2024 11:39',
        statusIcon: <Transfer />,
        statusText: 'Transfer',
        img: Test,
        price: '0.7 ETH',
    },
    {
        id: 5,
        title: 'ChromaticCascade.art',
        date: 'September 17, 2024 16:05',
        statusIcon: <Sale />,
        statusText: 'Sale',
        img: Test,
        price: '1.8 ETH',
    },
]

export const activityData = [
    {
        id: 1,
        activityBadgeIcon: <Sale />,
        activityBadge: 'Sale',
        activityImage: ActivityImage01.src,
        activityTitle: 'CycleOfEndlessRebirths.com',
        activityDate: 'April 11, 2024 17:06',
        activityPrice: '0.8 ETH',
    },
    {
        id: 2,
        activityBadgeIcon: <Transfer />,
        activityBadge: 'Transfer',
        activityImage: ActivityImage02.src,
        activityTitle: 'CycleOfEndlessRebirths.com1',
        activityDate: 'February 27, 2024 08:14',
        activityPrice: '—',
    },
    {
        id: 3,
        activityBadgeIcon: <Sale />,
        activityBadge: 'Sale',
        activityImage: ActivityImage01.src,
        activityTitle: 'CycleOfEndlessRebirths.com',
        activityDate: 'February 04, 2024 16:49',
        activityPrice: '1.001 ETH',
    },
    {
        id: 4,
        activityBadgeIcon: <ListActivity />,
        activityBadge: 'List',
        activityImage: ActivityImage04.src,
        activityTitle: 'CycleOfEndlessRebirths.com',
        activityDate: 'February 04, 2024 14:57',
        activityPrice: '1.001 ETH',
    },
    {
        id: 5,
        activityBadgeIcon: <Sale />,
        activityBadge: 'Sale',
        activityImage: ActivityImage05.src,
        activityTitle: 'CycleOfEndlessRebirths.com1',
        activityDate: 'March 30, 2024 08:24',
        activityPrice: '0.8 ETH',
    },
    {
        id: 6,
        activityBadgeIcon: <MintActivity />,
        activityBadge: 'Mint',
        activityImage: ActivityImage05.src,
        activityTitle: 'CycleOfEndlessRebirths.com1',
        activityDate: 'March 27, 2024 20:56',
        activityPrice: '—',
    },
]
