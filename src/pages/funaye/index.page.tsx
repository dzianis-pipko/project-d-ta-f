import useBreakpoints from '@/utils/hooks/useBreakpoints'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Box } from '@chakra-ui/react'
import { Footer } from '@/components/Footer/Footer'
import React from 'react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './Funa.module.scss'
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
            id: '5',
            image: '/assets/funa/5.png',
            video: '/assets/funa/5.mov',
            title: 'Funa Ye',
            description: 'Video, 16 s, Price 2.9 ETH\n' + 'Edition of 1 + 1AP',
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
                                <span className={styles.smallText}>
                                    Funa Ye
                                </span>
                                <h1 className={styles.headerTitle}>
                                    Neo&#8209;Mastr Portraits
                                </h1>
                            </div>
                        </div>
                        <div className={styles.curatorsNote}>
                            <span className={styles.smallText}>
                                ABOUT THE WORK
                            </span>
                            <p>
                                {'Neo-Mastr Portraits is a series of unique pieces made using GAN technology, which delves into the multifaceted identity, culture, and aesthetics of modern China through AI-driven artistic representation. The project analyses the portraits of Chinese ethnic minorities and the selfies of Smart — a well-known subculture in China that has a very distinct sense of identity — to create avatars for the Smart community. \n' +
                                    '\n' +
                                    'The Smarts (also known as Shamate in Mandarin Chinese) are second-generation migrant workers seeking self-expression through unique aesthetics, blending Chinese post-Internet, folk culture, and mass production influences. The AI training involves collecting selfies from platforms like Qzone, Audition, Baidu, and Kuai, alongside ethnographic photographs.'}
                            </p>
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
                                                    await onSubmit({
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

                        <div className={styles.bio}>
                            <div className={styles.bioLeft}>
                                <img
                                    src={'/assets/funa/bio.png'}
                                    alt={'funa'}
                                />
                            </div>
                            <div className={styles.bioRight}>
                                <span className={styles.smallText}>
                                    ARTIST BIO
                                </span>
                                <p className={styles.bioText}>
                                    {'Funa Ye is an artist exploring the relationship between the realities of everyday life and the perceived connection between authority and social life. Funa Ye’s practice studies the different power structures, ethnic groups, and the fictional space of propaganda striving for the concept of ‘perfection’ within an ideological system, and a utopian landscape. Therefore, the work is politically charged, subtly engaged in pastiche as a satirising style of propaganda, rich in reference, parody, and irony of uniformity cultures. \n' +
                                        '\n' +
                                        'Funa holds a BA in Experimental Art from Central Academy of Fine Arts (China), an MA in Fine Art from Central Saint Martins College of Art and Design (UK). She is currently pursuing a practice led PhD at Slade School of Fine Art (UK).\n' +
                                        '\n' +
                                        'She has been an artist-in-residence at K11 Foudation (Hong Kong), Pro Helvetia Swiss Council 2018 Studio Residency (Bern) and exhibited her work internationally – from Eil Klein Gallery (New York) to Bilsart (Istanbul) and Nottingham Contemporary.\n' +
                                        'Funa is based in London.'}
                                </p>
                            </div>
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
