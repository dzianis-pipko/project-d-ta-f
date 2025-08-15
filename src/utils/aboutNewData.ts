import GridImage01 from '@/assets/aboutNew/grid-image-01.jpg'
import GridImage02 from '@/assets/aboutNew/grid-image-02.jpg'
import GridImage03 from '@/assets/aboutNew/grid-image-03.jpg'
import GridImage04 from '@/assets/aboutNew/grid-image-04.jpg'
import GridImage05 from '@/assets/aboutNew/grid-image-05.jpg'
import GridImage06 from '@/assets/aboutNew/grid-image-06.jpg'
import GridImage07 from '@/assets/aboutNew/grid-image-07.jpg'
import GridImage08 from '@/assets/aboutNew/grid-image-08.jpg'
import GridImage09 from '@/assets/aboutNew/grid-image-09.jpg'
import GridImage10 from '@/assets/aboutNew/grid-image-10.jpg'
import GridImage11 from '@/assets/aboutNew/grid-image-11.jpg'
import GridImage12 from '@/assets/aboutNew/grid-image-12.jpg'
import GridImage13 from '@/assets/aboutNew/grid-image-13.jpg'
import GridImage14 from '@/assets/aboutNew/grid-image-14.jpg'
import GridImage15 from '@/assets/aboutNew/grid-image-15.jpg'
import GridImage16 from '@/assets/aboutNew/grid-image-16.jpg'
import GridImage17 from '@/assets/aboutNew/grid-image-17.jpg'
import GridImage18 from '@/assets/aboutNew/grid-image-18.jpg'
import GridImage19 from '@/assets/aboutNew/grid-image-19.jpg'
import GridImage20 from '@/assets/aboutNew/grid-image-20.jpg'
import GridImage21 from '@/assets/aboutNew/grid-image-21.jpg'
import GridImage22 from '@/assets/aboutNew/grid-image-22.jpg'
import GridImage23 from '@/assets/aboutNew/grid-image-23.jpg'
import GridImage24 from '@/assets/aboutNew/grid-image-24.jpg'
import GridImage25 from '@/assets/aboutNew/grid-image-25.jpg'
import GridImage26 from '@/assets/aboutNew/grid-image-26.jpg'
import GridImage27 from '@/assets/aboutNew/grid-image-27.jpg'
import GridImage28 from '@/assets/aboutNew/grid-image-28.jpg'

import Advisors01 from '@/assets/aboutNew/advisors-01.jpg'
import Advisors02 from '@/assets/aboutNew/advisors-02.jpg'
import Advisors03 from '@/assets/aboutNew/advisors-03.jpg'
import Advisors04 from '@/assets/aboutNew/advisors-04.jpg'
import Advisors05 from '@/assets/aboutNew/advisors-05.jpg'

import Curators01 from '@/assets/aboutNew/curators-01.jpg'
import Curators02 from '@/assets/aboutNew/curators-02.jpg'
import Curators03 from '@/assets/aboutNew/curators-03.jpg'
import Curators04 from '@/assets/aboutNew/curators-04.jpg'
import Curators05 from '@/assets/aboutNew/curators-05.jpg'

import { Achtung, Circles, Mouce } from '@/assets/aboutNew'
import { ComponentType } from 'react'

export const boxes = [
    {
        id: 1,
        src: GridImage01.src,
    },
    {
        id: 2,
        src: GridImage02.src,
    },
    {
        id: 3,
        src: GridImage03.src,
    },
    {
        id: 4,
        src: GridImage04.src,
    },
    {
        id: 5,
        src: GridImage05.src,
    },
    {
        id: 6,
        src: GridImage06.src,
    },
    {
        id: 7,
        src: GridImage07.src,
    },
    {
        id: 8,
        src: GridImage08.src,
    },
    {
        id: 9,
        src: GridImage09.src,
    },
    {
        id: 10,
        src: GridImage10.src,
    },
    {
        id: 11,
        src: GridImage11.src,
    },
    {
        id: 12,
        src: GridImage12.src,
    },
    {
        id: 13,
        src: GridImage13.src,
    },
    {
        id: 14,
        src: GridImage14.src,
    },
    {
        id: 15,
        src: GridImage15.src,
    },
    {
        id: 16,
        src: GridImage16.src,
    },
    {
        id: 17,
        src: GridImage17.src,
    },
    {
        id: 18,
        src: GridImage18.src,
    },
    {
        id: 19,
        src: GridImage19.src,
    },
    {
        id: 20,
        src: GridImage20.src,
    },
    {
        id: 21,
        src: GridImage21.src,
    },
    {
        id: 22,
        src: GridImage22.src,
    },
    {
        id: 23,
        src: GridImage23.src,
    },
    {
        id: 24,
        src: GridImage24.src,
    },
    {
        id: 25,
        src: GridImage25.src,
    },
    {
        id: 26,
        src: GridImage26.src,
    },
    {
        id: 27,
        src: GridImage27.src,
    },
    {
        id: 28,
        src: GridImage28.src,
    },
]

export interface IAdvisorsProps {
    id: number
    image: string
    title: string
    preTitle: string
    desc: string
}

export const advisors: IAdvisorsProps[] = [
    {
        id: 1,
        image: Advisors01.src,
        title: 'Vlada One',
        preTitle: 'CTO & Blockchain Advisor',
        desc: 'Vlada is responsible for product development, oversees technology strategy, evaluates tech trends, and fosters innovation within the team.',
    },
    {
        id: 2,
        image: Advisors02.src,
        title: 'Stefanie De Regel',
        preTitle: 'Strategic Advisor',
        desc: 'Stefanie is responsible for developing strategic partnerships, building relationships with artists, and broadening TAEX’s market presence.',
    },
    {
        id: 3,
        image: Advisors03.src,
        title: 'Sofya Chibis',
        preTitle: 'Content Advisor',
        desc: 'Sofya oversees all TAEX content and is responsible for developing content and editorial strategy, written communications and ethics.',
    },
    {
        id: 4,
        image: Advisors04.src,
        title: 'Ekaterina Zhingel ',
        preTitle: 'SMM & Artist Coordinator',
        desc: 'Ekaterina is responsible for the content on TAEX social media and the coordination of artists and curators.',
    },
    {
        id: 5,
        image: Advisors05.src,
        title: 'Darja Kočerova',
        preTitle: 'Client Advisor',
        desc: 'Darja is boosting the clients network and events, assisting with the special projects.',
    },
]

export interface ICuratorsProps {
    id: number
    image: string
    title: string
    desc: string
}

export const curators: ICuratorsProps[] = [
    {
        id: 1,
        image: Curators01.src,
        title: 'Margarita Kuleva',
        desc: 'Margarita is a sociologist of culture, artist, and curator based in New York. She is a Visiting Professor at Tufts University.',
    },
    {
        id: 2,
        image: Curators02.src,
        title: 'Antonio Geusa',
        desc: 'Antonio is a professional curator and a renowned researcher of art and technologies based in Italy.',
    },
    {
        id: 3,
        image: Curators03.src,
        title: 'Daniel Peace',
        desc: '​​Daniel is the founder of SIILK gallery and curator, focused on supporting emerging visual artists who belong to underground/alternative scenes.',
    },
    {
        id: 4,
        image: Curators04.src,
        title: 'Caterina Licitra',
        desc: 'Caterina is a Co-Founder of The Lux Room. She curates the Gio Ponti Legacy in Asia, USA, Latin America & Middle East as well as the Lisa Ponti Archives.',
    },
    {
        id: 5,
        image: Curators05.src,
        title: 'Kim Randall-Stevens',
        desc: 'Kim is the Founder of The Lux Room with over 23 years experience in the contemporary art world, beginning in London art galleries on through to international art fairs.',
    },
]

export interface IServicesProps {
    id: number
    Icon: ComponentType
    title: string
    subTitleOne: string
    subDescOne: string
    subTitleTwo: string
    subDescTwo: string
    subTitleThree: string
    subDescThree: string
}

export const services = [
    {
        id: 1,
        Icon: Mouce,
        title: 'FOR ARTISTS',

        subTitleOne: 'SMART CONTRACTS DEPLOYMENT',
        subDescOne: 'Secure intellectual rights with bespoke smart contracts.',
        subTitleTwo: 'Collections production',
        subDescTwo: 'Unlocking creative opportunities of blockchain.',
        subTitleThree: 'Curatorial Support',
        subDescThree: 'Expert guidance and support from our curators.',
    },
    {
        id: 2,
        Icon: Achtung,
        title: 'FOR COLLECTORS',

        subTitleOne: 'Collection Advisory',
        subDescOne:
            'Receive advice and support in maintaining your collection.',
        subTitleTwo: 'Blockchain Support',
        subDescTwo:
            'Get help setting up your crypto wallet, collection, and more.',
        subTitleThree: 'TAEX Collectors Club Services',
        subDescThree:
            'Enjoy early-bird drop access, passes to private art events, and other benefits.',
    },
    {
        id: 3,
        Icon: Circles,
        title: 'FOR GALLERIES AND INSTITUTIONS',

        subTitleOne: 'Blockchain Facilitation',
        subDescOne:
            'Technical services for any blockchain project you have in mind.',
        subTitleTwo: 'Events Organisation',
        subDescTwo: 'TAEX can facilitate advanced showcases worldwide.',
        subTitleThree: 'Collections Production',
        subDescThree:
            'Release compelling digital art collections that attract audiences.',
    },
]
