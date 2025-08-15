import { observer } from 'mobx-react-lite'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import { Box, Flex, IconButton } from '@chakra-ui/react'
import { type Artist, type Curator, getCuratorById } from '@/api/authors'
import styles from './Curator.module.scss'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import React, { useMemo, useState } from 'react'
import { GetServerSideProps } from 'next'
import { useTranslate } from '@/utils/hooks/useTranslate'
import {
    Drop,
    FutureDropResponse,
    Token,
    getDrops,
    getFutureDrops,
} from '@/api/drops'
import { PersonCard } from '@/components/CuratorsPage/PersonCard/PersonCard'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { formatPersonName } from '@/utils/personUtils'
import { convertMetadatableObjectToOpengraphItems } from '@/utils/metadata'
import { ArtistGrig, ArtistList, ArtsistShowMore } from '@/assets'
import Exhibitions from '@/components/ArtistsPage/exhibitions/Exhibitions'
import Press from '@/components/ArtistsPage/Press/Press'
import Image from 'next/image'

export interface TokenWithLink extends Token {
    link: string | null
}

interface CuratorProps {
    curator: Curator
    artists: Artist[]
    tokens: TokenWithLink[]
    drops: Drop[]
    futureDrops: FutureDropResponse[]
}

const Curator: React.FC<CuratorProps> = ({ curator }) => {
    const { translate } = useTranslate()
    const { isMobile, isXl } = useBreakpoints()

    const [gridList, setGridList] = useState<boolean>(false)
    const [showAllArtists, setShowAllArtists] = useState<boolean>(false)

    const handleListClick = () => {
        setGridList(true)
    }

    const handleGridClick = () => {
        setGridList(false)
    }

    const handleShowMore = () => {
        setShowAllArtists(!showAllArtists)
    }

    const artistsToRender = useMemo(() => {
        return showAllArtists ? curator.artists : curator.artists.slice(0, 8)
    }, [curator.artists, showAllArtists])

    return (
        <>
            <HeaderNavigation mode={'light'} />

            <Box pt={isXl ? 128 : 80} pb={isMobile ? 32 : '96px'}>
                <ContentContainer>
                    <Flex width={'100%'} flexDirection={'column'}>
                        <Flex
                            className={styles.sectionContainer}
                            justifyContent={'space-between'}
                            alignItems={'flex-start'}
                            width={'100%'}
                            pb={isMobile ? 32 : '128px'}
                            gap={isMobile ? 32 : '128px'}
                            borderBottom={
                                isMobile
                                    ? '0px solid #D8D8D8'
                                    : '1px solid #D8D8D8'
                            }
                            flexDirection={isMobile ? 'column-reverse' : 'row'}
                        >
                            <Box className={styles.sectionContent}>
                                <h1 className={styles.sectionTitle}>
                                    {formatPersonName(curator, translate)}
                                </h1>
                                <p className={styles.text}>
                                    {translate(curator, 'bio')}
                                </p>
                            </Box>

                            <Image
                                className={styles.sectionImage}
                                src={curator.avatar}
                                alt={curator.name}
                                width={539}
                                height={539}
                                objectFit="contain"
                            />
                            <h1 className={styles.sectionTitleMobile}>
                                {formatPersonName(curator, translate)}
                            </h1>
                        </Flex>
                    </Flex>
                </ContentContainer>
            </Box>
            <ContentContainer>
                <div className={styles.collections}>
                    <div className={styles.exhibitions}>
                        <h3>EXHIBITIONS</h3>
                        <Exhibitions exhibitionsData={curator} />
                    </div>
                    <div className={styles.press}>
                        <h3>PRESS AND NEWS</h3>
                        <Press news={curator?.news || []} />
                    </div>
                </div>
            </ContentContainer>
            <ContentContainer>
                <Flex width={'100%'} flexDirection={'column'}>
                    <div className={styles.artworksHead}>
                        <h3 className={styles.artworks}>ARTISTS</h3>
                        <div className={styles.switch}>
                            <IconButton
                                aria-label="Menu Button"
                                size="lg"
                                mr={2}
                                icon={<ArtistGrig />}
                                onClick={handleListClick}
                                color={gridList ? '#333333' : '#A0A0A0'}
                            />
                            <IconButton
                                aria-label="Menu Button"
                                size="lg"
                                mr={2}
                                icon={<ArtistList />}
                                onClick={handleGridClick}
                                color={!gridList ? '#333333' : '#A0A0A0'}
                            />
                        </div>
                    </div>
                    <div
                        className={
                            gridList ? styles.artistsGrid : styles.artists
                        }
                    >
                        {artistsToRender.map((artist, index) => (
                            <div
                                className={
                                    gridList ? styles.artistGrid : styles.artist
                                }
                                key={index}
                            >
                                <PersonCard person={artist} link={'/artist/'} />
                            </div>
                        ))}
                    </div>
                    {curator.artists.length > 8 && (
                        <div
                            className={styles.showMoreBtn}
                            onClick={handleShowMore}
                        >
                            <p>{showAllArtists ? 'Show less' : 'Show more'}</p>
                            <IconButton
                                aria-label="arrow down"
                                size="lg"
                                icon={<ArtsistShowMore />}
                                style={{
                                    transform: showAllArtists
                                        ? 'rotate(180deg)'
                                        : 'rotate(0deg)',
                                    transition: 'transform 0.3s ease',
                                }}
                            />
                        </div>
                    )}
                </Flex>
            </ContentContainer>

            <Footer mode={'light'} />
        </>
    )
}

export default observer(Curator)

export const getCuratorServerSideProps: GetServerSideProps<
    any,
    { id: string }
> = async (context) => {
    try {
        if (!context.params) return { props: {} }

        const { id } = context.params
        const [curator, drops, futureDrops] = await Promise.all([
            getCuratorById(id),
            getDrops(),
            getFutureDrops(),
        ])
        const artists = []

        const openGraphData = curator
            ? convertMetadatableObjectToOpengraphItems(curator)
            : {}

        /*  const tokensFromDrops = drops
             .map((d) => d.tokens || [])
             .flat()
             .filter((token) => token?.artist?.id === Number(id))
             .map((token) => ({
                 ...token,
                 link: `/token/${token.id}`,
             }))
      */
        /*   const tokensFromFutureDrops = futureDrops
            .map((d) => d.tokens || [])
            .flat()
            .filter((token) => token?.artist?.id === Number(id))
            .map((token) => ({ ...token, link: null }))
     */
        return {
            props: {
                curator,
                artists,
                drops,
                futureDrops,
                openGraphData,
                /*     tokens: [
                    ...tokensFromDrops,
                    ...tokensFromFutureDrops
                ], */
            },
        }
    } catch (error) {
        console.error('Error in getCuratorServerSideProps:', error)
        return {
            props: {
                curator: null,
                artists: [],
                drops: [],
                futureDrops: [],
                openGraphData: {},
            },
        }
    }
}
