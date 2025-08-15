import React, { useMemo, useState } from 'react'
import { observer } from 'mobx-react-lite'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import { Box, Flex, IconButton } from '@chakra-ui/react'
import { getArtistById, getCollectionsByArtistID } from '@/api/authors'
import styles from './Artist.module.scss'
import type { Artist } from '@/api/authors'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { formatPersonName } from '@/utils/personUtils'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { GetServerSideProps } from 'next'
import { convertMetadatableObjectToOpengraphItems } from '@/utils/metadata'
import Exhibitions from '@/components/ArtistsPage/exhibitions/Exhibitions'
import Press from '@/components/ArtistsPage/Press/Press'
import { ArtistGrig, ArtistList, ArtsistShowMore } from '@/assets'
import Image from 'next/image'
import { ArtworksCards } from '@/components/ArtistPageComponents/ArtworksCards/ArtworksCards'
import { Token, getTokensByArtistID } from '@/api/tokens'
import { CollectionTokens } from '@/api/collections'
import CollectionCard from '../../collections/components/CollectionCard/CollectionCard'

export interface TokenWithLink extends Token {
    link: string | null
}

interface CuratorProps {
    artist: Artist
    tokens: TokenWithLink[]
    collections: CollectionTokens[]
}

const Artist: React.FC<CuratorProps> = ({ artist, tokens, collections }) => {
    const { translate } = useTranslate()
    const { isMobile, isXl } = useBreakpoints()
    const [artworkList, setArtworkList] = useState<boolean>(false)
    const initialVisibleCount = 8
    const [visibleCount, setVisibleCount] = useState(initialVisibleCount)

    const items = useMemo(() => {
        return tokens
            .slice(0, visibleCount)
            .map((token) => (
                <ArtworksCards
                    key={token.id}
                    token={token}
                    imgHeight={artworkList ? '216px' : '384px'}
                />
            ))
    }, [tokens, artworkList, visibleCount])

    const itemsCol = useMemo(() => {
        return collections.map((collection) => {
            return (
                <CollectionCard
                    key={collection.id}
                    collection={collection}
                    imgHeight="390px"
                />
            )
        })
    }, [collections])

    const handleSwitchArtworkGrid = () => {
        setArtworkList(false)
    }

    const handleSwitchArtworkList = () => {
        setArtworkList(true)
    }

    const handleShowMore = () => {
        if (visibleCount >= tokens.length) {
            setVisibleCount(initialVisibleCount)
        } else {
            setVisibleCount((prev) =>
                Math.min(prev + initialVisibleCount, tokens.length),
            )
        }
    }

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
                                    {formatPersonName(artist, translate)}
                                </h1>
                                <p className={styles.text}>
                                    {translate(artist, 'bio')}
                                </p>
                            </Box>

                            <Image
                                className={styles.sectionImage}
                                src={artist.avatar}
                                alt={artist.name || ''}
                                width={539}
                                height={539}
                                objectFit="contain"
                            />
                            <h1 className={styles.sectionTitleMobile}>
                                {formatPersonName(artist, translate)}
                            </h1>
                        </Flex>
                    </Flex>
                </ContentContainer>
            </Box>
            {artist.exhibitionsSolo ||
                (artist.news.length > 0 && (
                    <ContentContainer>
                        <div className={styles.collections}>
                            <div className={styles.exhibitions}>
                                {artist.exhibitionsSolo && (
                                    <>
                                        <h3>EXHIBITIONS</h3>
                                        <Exhibitions exhibitionsData={artist} />
                                    </>
                                )}
                            </div>
                            <div className={styles.press}>
                                {artist.news.length > 0 ? (
                                    <>
                                        <h3>PRESS AND NEWS</h3>
                                        <Press news={artist?.news || []} />
                                    </>
                                ) : null}
                            </div>
                        </div>
                    </ContentContainer>
                ))}

            <Box>
                {collections.length > 0 && (
                    <ContentContainer>
                        <div className={styles.artworksWrapperCollections}>
                            <h3 className={styles.artworks}>COLLECTIONS</h3>
                            <ul className={styles.mobileContainerCollections}>
                                {itemsCol.slice(0, 4).map((item, index) => (
                                    <li
                                        key={index}
                                        className={
                                            styles.mobileSectionCollections
                                        }
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </ContentContainer>
                )}

                {tokens.length > 0 && (
                    <ContentContainer>
                        <div className={styles.artworksWrapper}>
                            <div className={styles.artworksHead}>
                                <h3 className={styles.artworks}>ARTWORKS</h3>
                                <div className={styles.switch}>
                                    <IconButton
                                        aria-label="artist-list"
                                        size="lg"
                                        icon={<ArtistList />}
                                        color={
                                            !artworkList ? '#333333' : '#A0A0A0'
                                        }
                                        onClick={handleSwitchArtworkGrid}
                                    />
                                    <IconButton
                                        aria-label="artist-grig"
                                        size="lg"
                                        icon={<ArtistGrig />}
                                        color={
                                            artworkList ? '#333333' : '#A0A0A0'
                                        }
                                        onClick={handleSwitchArtworkList}
                                    />
                                </div>
                            </div>
                            <ul className={styles.mobileContainer}>
                                {items.map((item, index) => (
                                    <li
                                        key={index}
                                        className={
                                            artworkList
                                                ? styles.mobileSectionList
                                                : styles.mobileSection
                                        }
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            {tokens.length > initialVisibleCount && (
                                <div
                                    className={styles.arrow}
                                    onClick={handleShowMore}
                                >
                                    <p>
                                        {visibleCount >= tokens.length
                                            ? 'Show less'
                                            : 'Show more'}
                                    </p>
                                    <IconButton
                                        aria-label="arrow down"
                                        size="lg"
                                        icon={<ArtsistShowMore />}
                                        style={{
                                            transform:
                                                visibleCount >= tokens.length
                                                    ? 'rotate(180deg)'
                                                    : 'rotate(0deg)',
                                            transition: 'transform 0.3s ease',
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    </ContentContainer>
                )}
            </Box>

            <Footer mode={'light'} />
        </>
    )
}

export default observer(Artist)

// ... existing code ...

export const getArtistServerSideProps: GetServerSideProps<
    any,
    { id: string }
> = async (context) => {
    if (!context.params) return { props: {} }

    const { id } = context.params

    try {
        const [artist, tokens, collections] = await Promise.all([
            getArtistById(id),
            getTokensByArtistID(id),
            getCollectionsByArtistID(id),
        ])

        const openGraphData = artist
            ? convertMetadatableObjectToOpengraphItems(artist)
            : {}

        return {
            props: {
                artist: artist,
                tokens: tokens.data,
                collections: collections,
                openGraphData: openGraphData,
            },
        }
    } catch (error) {
        console.error('Error fetching artist data:', error)
        return {
            props: {
                artist: null,
                tokens: [],
                collections: [],
                openGraphData: {},
            },
        }
    }
}
