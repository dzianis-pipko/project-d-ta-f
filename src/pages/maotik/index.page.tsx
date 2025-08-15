import useBreakpoints from '@/utils/hooks/useBreakpoints'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Box } from '@chakra-ui/react'
import { Footer } from '@/components/Footer/Footer'
import React from 'react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './Maotik.module.scss'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import { OrderForm } from '@/pages/maotik/OrderForm'
import axios from 'axios'
import { Curator } from '@/api/authors'
import { CloseIcon } from '@/assets'

function Maotik() {
    const [modalOpen, setModalOpen] = React.useState<string | null>(null)
    const { isMobile } = useBreakpoints()
    const items = [
        {
            id: '1',
            image: '/assets/maotik/1.png',
            video: '/assets/maotik/1.mp4',
            title: 'MATERIA: Liquid (2023), Price 3.9 ETH',
            description:
                'Video rendered from a real-time generative system 2 min',
        },
        {
            id: '2',
            image: '/assets/maotik/2.png',
            video: '/assets/maotik/2.mp4',
            title: 'MATERIA: Solid (2023), Price 3.9 ETH',
            description:
                'Video rendered from a real-time generative system 2 min',
        },
        {
            id: '3',
            image: '/assets/maotik/3.png',
            video: '/assets/maotik/3.mp4',
            title: 'MATERIA: Gas (2023), Price 3.9 ETH',
            description:
                'Video rendered from a real-time generative system 2 min',
        },
    ]

    const onSubmit = async ({
        name,
        email,
        path,
    }: {
        name: string
        email: string
        path: string | null
    }) => {
        await axios.post<Curator[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/reserve`,
            { name, email, path },
        )
        setModalOpen(null)
    }

    // TODO: add typings
    const onSubmitClick = (e: any) => {
        e.preventDefault()
        void onSubmit({
            name: e.target[0].value,
            email: e.target[1].value,
            path: modalOpen,
        })
    }

    return (
        <>
            <HeaderNavigation mode={'dark'} />
            <Box background={'#000'} pt={isMobile ? 113 : 222} width={'100%'}>
                <ContentContainer>
                    <div className={styles.container}>
                        <div className={styles.header}>
                            <div className={styles.headerLeft}>
                                <span className={styles.smallText}>MAOTIK</span>
                                <h1 className={styles.headerTitle}>MATERIA</h1>
                            </div>
                            <div className={styles.headerRight}>
                                <span className={styles.headerText}>
                                    TAEX is delighted to present an  NFT drop
                                    MATERIA by the French digital artist MAOTIK.
                                </span>
                            </div>
                        </div>
                        <div className={styles.curatorsNote}>
                            <span className={styles.smallText}>
                                {"CURATOR'S NOTE"}
                            </span>
                            <p>
                                {'The unique NFT drop based on audiovisual works by Maotik presents the reflections of the eternal and the natural, recreated and artistically reinterpreted by the author. The unpredictability of accidental consequences is part of the author’s creative search. \n' +
                                    '\n' +
                                    'MAOTIK uses generative tools to create a mirror-like synergy between the real and digital worlds, coding algorithms inextricably inspired by nature. He creates audiovisual sculptures that can breathe, move, and change shape; a mixture of nature, science, and technology that brings unique and unrepeatable experiences to the audience.'}
                            </p>
                        </div>

                        <div className={styles.bio}>
                            <div className={styles.bioLeft}>
                                <img
                                    src={'/assets/maotik/bio.png'}
                                    alt={'maotik'}
                                />
                            </div>
                            <div className={styles.bioRight}>
                                <span className={styles.smallText}>BIO</span>
                                <p className={styles.bioText}>
                                    {'MAOTIK (Mathieu Le Sourd) is a French digital artist, who creates work at the intersection of art, science, and technology — immersive environments, interactive installations, digital architectural sculptures, and audiovisual performances. He presents projects of an unpredictable nature, which humanise technology by bringing it closer to our comprehension.\n' +
                                        '\n' +
                                        'Through the use of computer-generated algorithms, which MAOTIK tweaks with his own tools so that they improvise in real time and show contingency, his works transform the perception of space. Being in constant collaboration with artists from other disciplines as well as scientists, he investigates the relation between the arts and technology, exploring new artistic languages.\n' +
                                        '\n' +
                                        'MAOTIK holds a number of degrees, including Digital Media Production from the University of the Arts (London), an MA in Digital Arts from Pompeu Fabra University (Barcelona). He later went on to teach as a professor with a focus on interactive design, generative design, augmented and virtual reality environments at the CODE University of Applied Sciences (Berlin). \n' +
                                        '\n' +
                                        'Over the last few years, his work has been presented at a number of international festivals and institutions, such as Mutek in Montreal, Sónar in Barcelona, Oi Futuro in Rio, Art Basel, Frieze London, FIAC Paris, Signal Festival in Prague, the British Film Institute in London, ARS Electronica in Linz, Miraikan Science Museum in Tokyo, Bucheon Art Bunker B39 Seoul, Funkhaus Berlin, and Philharmonie de Paris.'}
                                </p>
                                <br />
                                <br />
                                <a href="http://maotik.com" target={'_blank'}>
                                    Personal website
                                </a>
                                <a
                                    href="https://instagram.com/maotik?igshid=MzRlODBiNWFlZA=="
                                    target={'_blank'}
                                >
                                    Instagram
                                </a>
                            </div>
                        </div>

                        <div className={styles.items}>
                            {items.map((item, index) => (
                                <div className={styles.item} key={index}>
                                    <Video
                                        options={{
                                            poster: item.image,
                                            sources: [
                                                {
                                                    src: item.video,
                                                    type: 'video/mp4',
                                                    selected: true,
                                                },
                                            ],
                                            autoplay: 'muted',
                                            preload: 'auto',
                                        }}
                                        className={styles.video}
                                    />
                                    <div className={styles.itemContent}>
                                        <div className={styles.textContainer}>
                                            <span className={styles.itemName}>
                                                MAOTIK
                                            </span>
                                            <span className={styles.itemName}>
                                                {item.title}
                                            </span>
                                            <span
                                                className={
                                                    styles.itemDescription
                                                }
                                            >
                                                {item.description}
                                            </span>
                                        </div>
                                        {isMobile ? (
                                            <OrderForm
                                                onSubmit={async ({
                                                    name,
                                                    email,
                                                }) => {
                                                    void onSubmit({
                                                        name,
                                                        email,
                                                        path: item.id,
                                                    })
                                                }}
                                            />
                                        ) : (
                                            <button
                                                className={styles.modalButton}
                                                onClick={() => {
                                                    setModalOpen(item.id)
                                                }}
                                            >
                                                Reserve
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </ContentContainer>
            </Box>
            <Footer mode={'dark'} showSubscribe={false} />

            {modalOpen && (
                <div className={styles.modalWrapper}>
                    <div className={styles.modal}>
                        <button
                            className={styles.closeButton}
                            aria-label="Close"
                            type="button"
                            onClick={() => {
                                setModalOpen(null)
                            }}
                        >
                            <CloseIcon />
                        </button>

                        <div className={styles.modalHeading}>Reserve</div>
                        <form className={styles.form} onSubmit={onSubmitClick}>
                            <input
                                type={'text'}
                                placeholder={'Full Name'}
                                required
                            />
                            <input
                                type={'email'}
                                placeholder={'Email'}
                                required
                            />
                            <button
                                className={styles.modalButton1}
                                type={'submit'}
                            >
                                Send
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}

export default Maotik
