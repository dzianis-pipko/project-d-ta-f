import useBreakpoints from '@/utils/hooks/useBreakpoints'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Box } from '@chakra-ui/react'
import { Footer } from '@/components/Footer/Footer'
import React from 'react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './Andrea.module.scss'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import { OrderForm } from '@/pages/maotik/OrderForm'
import axios from 'axios'
import { Curator } from '@/api/authors'
import { CloseIcon } from '@/assets'
import clsx from 'clsx'

function Maotik() {
    const [loggedIn, setLoggedIn] = React.useState<boolean>(false)
    const [modalOpen, setModalOpen] = React.useState<string | null>(null)
    const [error, setError] = React.useState<boolean>(false)

    const { isMobile } = useBreakpoints()
    const items = [
        {
            id: '4',
            image: '/assets/andrea/4.png',
            title: 'Andrea Bonaceto',
            description: 'Symmetric Paradox',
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

    const login = async (e: any) => {
        e.preventDefault()
        const password = e.target[0].value
        const response = await axios.post<{
            error: boolean
        }>(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/login`, {
            password,
        })
        if (response.data.error === false) {
            setLoggedIn(true)
        } else {
            setError(true)
        }
    }

    if (!loggedIn) {
        return (
            <div className={clsx(styles.login, error ? styles.error : '')}>
                <form onSubmit={login}>
                    <input
                        onChange={() => {
                            setError(false)
                        }}
                        type="password"
                        placeholder="Password"
                        required
                    />
                    <button type={'submit'} className={styles.modalButton1}>
                        Enter
                    </button>
                </form>
            </div>
        )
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
                                    Andrea Bonaceto
                                </span>
                                <h1 className={styles.headerTitle}>
                                    Symmetric Paradox
                                </h1>
                            </div>
                        </div>
                        <div className={styles.curatorsNote}>
                            <span className={styles.smallText}>
                                ABOUT THE WORK
                            </span>
                            <p>
                                {'Symmetric Paradox is a riveting unique edition digital artwork by Andrea Bonaceto, which encapsulates the complexities of human perspective and the inherent linguistic contradictions. \n' +
                                    '\n' +
                                    'Through this piece, Bonaceto gives voice to an ever-evolving linguistic style, wherein every character resonates with the artist’s unique lexicon. This symmetry, while unusual, underlines a profound irony of our shared nature: we often stand at odds with one another, not because we are fundamentally different, but because our shared essence is moulded by distinct experiences. Thus, Symmetric Paradox offers a reflection on our shared tendency to believe in the objectivity of our views, while they are, in fact, the byproducts of subjective experiences. '}
                            </p>
                        </div>

                        <div className={styles.items}>
                            {items.map((item, index) => (
                                <div className={styles.item} key={index}>
                                    <Video
                                        options={{
                                            poster: item.image,
                                            sources: [],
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
                                    src={'/assets/andrea/bio.png'}
                                    alt={'andrea'}
                                />
                            </div>
                            <div className={styles.bioRight}>
                                <span className={styles.smallText}>
                                    ARTIST BIO
                                </span>
                                <p className={styles.bioText}>
                                    {'Andrea Bonaceto is an Italian artist celebrated for his artistic style that brings together visual art, poetry, and technology. He has established himself as a leading figure in the art world, with his innovative works being exhibited globally. \n' +
                                        '\n' +
                                        'With a multifaceted background that includes economics, finance, and blockchain technology, Bonaceto has skillfully melded these diverse disciplines into his artistic endeavours. This amalgamation has resulted in a distinctive artistic perspective, marking a significant contribution to the evolving landscape of contemporary art. Currently, Bonaceto is fully dedicated to his art, exploring new boundaries and concepts, and continuing to make a meaningful impact in the artistic community. One such example is Bonaceto’s collaboration with artificial intelligence robot Sophia.\n' +
                                        '\n' +
                                        'His work has been featured in international venues and institutions globally such as Museo della Permanente (Milan, IT), CAFA Art Museum (Beijing, CN), Musée des Art Décoratifs (Paris, FRA), W1 Curates (London, UK), Christie’s (London, UK), Phillips (London, UK), Times Square (New York, USA), Dreamverse Gallery (New York, USA), Art in Space (Dubai, UAE), Decentral Art Pavilion (Venice, IT), among others. \n' +
                                        '\n' +
                                        'Bonaceto has received several awards which includes Forbes 30 Under 30 Italy 2019, Talented Young Italian Award, Fortune 40 Under 40 Italy 2023.'}
                                </p>
                            </div>
                        </div>

                        <div className={styles.curatorsBios}>
                            <span className={styles.smallText}>
                                Curators’ bios
                            </span>
                            <Box display={'flex'} gap={'105px'}>
                                <div>
                                    <span>Kim Randall-Stevens</span>
                                    <p>
                                        {'Founder (The Lux Room), Curator\n' +
                                            '\n' +
                                            'The Lux Room visionary with over 23 years experience in the contemporary art world, beginning in London art galleries on through to international art fairs. Her connection with the industry is justified and grounded. Her extensive knowledge and experience with art and art technology gives her an inspired and enterprising window to this new ecosystem and the future of this industry. FEATURED ARTIST Andrea Bonaceto, born in 1989 in Pisa, is celebrated for his artistic style that brings together visual art, poetry, and technology. Andrea has showcased his artwork across the globe, and high-profile auction houses such as Christie’s and Phillips have featured and sold his pieces.'}
                                    </p>
                                </div>

                                <div>
                                    <span>Caterina Licitra</span>
                                    <p>
                                        {'Co-Founder (The Lux Room), Curator\n' +
                                            '\n' +
                                            'For Caterina, art is a passion and pedigree woven into her DNA. As a catalyst and curator, designer and artist, she does not see a barrier between creativity and reality. She curates the Gio Ponti Legacy in Asia, USA, Latin America & Middle East as well as the Lisa Ponti Archives. She has an extensive network in art, design and architecture that amplifies The Lux Room vision and deepens relationships amongst the creative communities.'}
                                    </p>
                                </div>
                            </Box>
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
