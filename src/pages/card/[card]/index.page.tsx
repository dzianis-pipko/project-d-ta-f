import { GetServerSideProps } from 'next'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import React, { useEffect } from 'react'
import { Box } from '@chakra-ui/react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import styles from './CardPage.module.scss'
import axios from 'axios'
import { Footer } from '@/components/Footer/Footer'
import { useRouter } from 'next/router'

interface IProps {
    card: string
}
const CardPage = ({ card }: IProps) => {
    const { push } = useRouter()
    const { isMobile } = useBreakpoints()
    const [activated, setActivated] = React.useState<boolean>(false)
    const [cardTaken, setCardTaken] = React.useState<boolean>(false)
    const [loading, setLoading] = React.useState<boolean>(true)
    const checkCard = async () => {
        try {
            await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/card/check`,
                { card },
            )
        } catch (e: any) {
            if (e.response?.status === 403) {
                setCardTaken(true)
            } else {
                void push('/404')
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        void checkCard()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const activateCard = async (e: any) => {
        e.preventDefault()
        if (activated) return
        const name = e.target[0].value
        const email = e.target[1].value
        try {
            await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/card/activate`,
                { card, name, email },
            )
            setActivated(true)
            e.target.reset()
        } catch (e: any) {
            if (e.response?.status === 400) {
                setActivated(true)
                e.target.reset()
            }
        }
    }

    return (
        <>
            <HeaderNavigation mode={'dark'} />
            <Box
                background={'#000'}
                color={'#FFF'}
                pt={isMobile ? 156 : 222}
                width={'100%'}
            >
                <ContentContainer>
                    <Box
                        mx={'auto'}
                        maxWidth={'375px'}
                        width={'100%'}
                        display={'flex'}
                        flexDirection={'column'}
                    >
                        <Box
                            display={'flex'}
                            alignItems={'center'}
                            flexDirection={'column'}
                            gap={'7px'}
                        >
                            <p className={styles.heading}>
                                Collectors Club Card
                            </p>
                            <p className={styles.headingText}>
                                {
                                    'Activate Your Collectors Club Card\nand unlock the exclusive benefits. '
                                }
                            </p>
                        </Box>
                        {!loading && (
                            <>
                                {cardTaken ? (
                                    <Box width={'100%'} my={'36px'}>
                                        <button
                                            disabled={true}
                                            className={styles.modalButton}
                                        >
                                            Card Taken
                                        </button>
                                    </Box>
                                ) : (
                                    <form
                                        className={styles.form}
                                        onSubmit={activateCard}
                                    >
                                        {!activated && (
                                            <>
                                                <input
                                                    type={'text'}
                                                    placeholder={'Full Name'}
                                                    required
                                                />
                                                <input
                                                    type={'email'}
                                                    placeholder={
                                                        'Email Address'
                                                    }
                                                    required
                                                />
                                            </>
                                        )}
                                        <button
                                            disabled={activated}
                                            className={styles.modalButton}
                                            type={'submit'}
                                        >
                                            {activated
                                                ? 'Card Activated'
                                                : 'Activate Card'}
                                        </button>
                                    </form>
                                )}
                            </>
                        )}

                        <div className={styles.block}>
                            <span className={styles.blockTitle}>
                                EVENT PASS
                            </span>
                            <span className={styles.blockText}>
                                Access private club events all around the world
                                and blockchain, and meet the artists and
                                curators at exclusive gatherings.
                            </span>
                        </div>

                        <div className={styles.block}>
                            <span className={styles.blockTitle}>
                                Exclusive content
                            </span>
                            <span className={styles.blockText}>
                                Read articles by our curators, artists, and
                                journalists across the globe, who bring out the
                                important insides of digital art and
                                collectorship.
                            </span>
                        </div>
                        <div className={styles.block}>
                            <span className={styles.blockTitle}>
                                Pocket gallery
                            </span>
                            <span className={styles.blockText}>
                                Showcase your collection of digital masterpieces
                                anywhere and anytime. Launches in December 2023.
                            </span>
                        </div>
                        <div className={styles.block}>
                            <span className={styles.blockTitle}>
                                First view
                            </span>
                            <span className={styles.blockText}>
                                Enjoy early bird access to our drops by
                                world-acclaimed artists.
                            </span>
                        </div>
                    </Box>
                </ContentContainer>
            </Box>
            <Footer showSubscribe={false} />
        </>
    )
}
export default CardPage

export const getServerSideProps: GetServerSideProps<
    any,
    { card: string }
> = async (context) => {
    if (!context.params) return { props: {} }

    const { card } = context.params

    return {
        props: {
            card,
        },
    }
}
