import { observer } from 'mobx-react'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import { Box, Flex } from '@chakra-ui/react'
import styles from './Book.module.scss'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

function Book() {
    const { t } = useTranslation()
    const { isMobile } = useBreakpoints()

    if (isMobile) {
        return (
            <>
                <Box background={'#000'}>
                    <HeaderNavigation mode={'dark'} />

                    <Flex flexDirection={'column'}>
                        <Box position={'relative'} height={591}>
                            <ContentContainer>
                                <Box className={styles.bookCover}>
                                    <img
                                        src={
                                            '/assets/collectors_club/bookFull.png'
                                        }
                                        alt={'book cover'}
                                    />
                                </Box>
                            </ContentContainer>
                            <Video
                                options={{
                                    poster: '/assets/collectors_club/sp_poster.png',
                                    sources: [
                                        {
                                            src: '/assets/collectors_club/sp_video1.mp4',
                                            type: 'video/mp4',
                                            selected: true,
                                        },
                                    ],
                                    autoplay: 'muted',
                                    preload: 'auto',
                                }}
                                className={styles.video}
                            />
                        </Box>

                        <ContentContainer>
                            <Flex mt={'32px'} flexDirection={'column'}>
                                <span className={styles.tag}>
                                    {t('pages.book.tag')}
                                </span>

                                <h1 className={styles.title}>
                                    {t('pages.book.title')}
                                </h1>

                                <p className={styles.description}>
                                    {t('pages.book.description')}
                                </p>

                                <button
                                    className={styles.downloadButton}
                                    onClick={console.log}
                                >
                                    {t('pages.book.viewAndDownload')}
                                </button>
                            </Flex>
                        </ContentContainer>
                    </Flex>
                </Box>

                <Footer />
            </>
        )
    }
    return (
        <>
            <Box background={'#000'}>
                <HeaderNavigation mode={'dark'} />

                <Box height={'951px'} width={'100%'} position={'relative'}>
                    <Video
                        options={{
                            poster: '/assets/collectors_club/sp_poster.png',
                            sources: [
                                {
                                    src: '/assets/collectors_club/sp_video1.mp4',
                                    type: 'video/mp4',
                                    selected: true,
                                },
                            ],
                            autoplay: 'muted',
                            preload: 'auto',
                        }}
                        className={styles.video}
                    />

                    <Box
                        position={'absolute'}
                        inset={0}
                        background={
                            'linear-gradient(0deg, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3))'
                        }
                    >
                        <ContentContainer>
                            <Flex
                                mt={'164px'}
                                width={'100%'}
                                gap={isMobile ? 0 : '145px'}
                                flexDirection={isMobile ? 'column' : 'row'}
                            >
                                <Box className={styles.bookCover}>
                                    <img
                                        src={
                                            '/assets/collectors_club/bookFull.png'
                                        }
                                        alt={'book cover'}
                                    />
                                </Box>

                                <Flex mt={'61px'} flexDirection={'column'}>
                                    <span className={styles.tag}>
                                        {t('pages.book.tag')}
                                    </span>

                                    <h1 className={styles.title}>
                                        {t('pages.book.title')}
                                    </h1>

                                    <p className={styles.description}>
                                        {t('pages.book.description')}
                                    </p>

                                    <button
                                        className={styles.downloadButton}
                                        onClick={console.log}
                                    >
                                        {t('pages.book.viewAndDownload')}
                                    </button>
                                </Flex>
                            </Flex>
                        </ContentContainer>
                    </Box>
                </Box>
            </Box>

            <Footer />
        </>
    )
}

export default observer(Book)
