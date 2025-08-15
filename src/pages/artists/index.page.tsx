import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import { Box, ChakraProps, Flex, IconButton } from '@chakra-ui/react'
import { Artist, getArtists, Person, searchByArtists } from '@/api/authors'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PersonCard } from '@/components/CuratorsPage/PersonCard/PersonCard'
import {
    alphabet,
    TabsSelector,
} from '@/components/ArtistsPage/TabsSelector/TabsSelector'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import styles from './Artists.module.scss'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { formatPersonName, getFirstLetter } from '@/utils/personUtils'
import { ArtistGrig, ArtistLink, ArtistList, ArtistSearch } from '@/assets'
import Link from 'next/link'
import debounce from 'lodash.debounce'

interface ArtistsProps {
    artists: Artist[]
}

function Artists({ artists }: ArtistsProps) {
    const [tab, setTab] = useState(-1)
    const { isMobile } = useBreakpoints()
    const { translate } = useTranslate()

    const [query, setQuery] = useState('')
    const [suggestions, setSuggestions] = useState<any[]>([])
    const [error, setError] = useState<string | null>(null)
    const abortControllerRef = useRef<AbortController | null>(null)

    useEffect(() => {
        if (tab >= 0) {
            const element = document.getElementById('grid-' + alphabet[tab])
            if (element) {
                const y =
                    element?.getBoundingClientRect().top +
                    window.pageYOffset -
                    120
                window.scrollTo({ top: y, behavior: 'smooth' })
            }
        }
    }, [tab])

    const fetchSuggestions = useCallback(
        async (searchQuery: string) => {
            function isAbortError(error: unknown): error is DOMException {
                return (
                    error instanceof DOMException && error.name === 'AbortError'
                )
            }

            if (abortControllerRef.current) {
                abortControllerRef.current.abort()
            }

            const controller = new AbortController()
            abortControllerRef.current = controller

            if (searchQuery.length > 0) {
                try {
                    const data = await searchByArtists(searchQuery)
                    setSuggestions(data)
                } catch (err) {
                    if (isAbortError(err)) {
                        // Request was aborted
                        return
                    }
                    if (err instanceof Error) {
                        setError(err.message)
                    } else {
                        setError('An unknown error occurred')
                    }
                }
            } else {
                setSuggestions([])
            }
        },
        [setSuggestions, setError, abortControllerRef],
    )

    const debouncedFetchSuggestions = useRef(
        debounce((searchQuery: string) => {
            fetchSuggestions(searchQuery)
        }, 300),
    ).current

    useEffect(() => {
        debouncedFetchSuggestions(query)
        return () => {
            debouncedFetchSuggestions.cancel()
        }
    }, [query, debouncedFetchSuggestions])

    const sortedArtists = useMemo(() => {
        const sorted: Record<string, Person[]> = {}
        artists
            .filter((a) => formatPersonName(a, translate))
            .forEach((artist) => {
                const firstLetter = getFirstLetter(artist, translate)
                const letter = alphabet.includes(firstLetter)
                    ? firstLetter
                    : '#'

                sorted[letter] = sorted[letter]
                    ? [...sorted[letter], artist]
                    : [artist]
            })

        return sorted
    }, [artists, translate])

    const activeKeys = Object.keys(sortedArtists).sort((a, b) =>
        a == '#' ? 1 : b == '#' ? -1 : a > b ? 1 : -1,
    )

    const mobileProps: ChakraProps = isMobile
        ? {
              position: 'sticky',
              top: 86,
              background: '#FFFFFF',
              zIndex: 5,
          }
        : {}

    const [gridList, setGridList] = useState<boolean>(false)

    const handleListClick = () => {
        setGridList(true)
    }

    const handleGridClick = () => {
        setGridList(false)
    }

    const filteredArtists = useMemo(() => {
        if (tab < 0) return artists
        const selectedLetter = alphabet[tab]
        return sortedArtists[selectedLetter] || []
    }, [tab, artists, sortedArtists])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setQuery(value)
        setError(null)

        if (value === '') {
            setSuggestions([])
        }
    }

    return (
        <>
            <HeaderNavigation mode={'light'} />
            <ContentContainer>
                <h2 className={styles.title}>Artists</h2>
            </ContentContainer>
            <ContentContainer>
                <Link
                    href="https://6kdkkh9ypk4.typeform.com/to/SrMtieYp"
                    className={styles.headMobile}
                >
                    Application for Artists
                    <IconButton
                        aria-label="Menu Button"
                        size="lg"
                        mr={2}
                        icon={<ArtistLink />}
                    />
                </Link>
            </ContentContainer>
            <ContentContainer>
                <Flex
                    pt={isMobile ? 24 : '64px'}
                    flexDirection={'column'}
                    width={'100%'}
                >
                    <Box
                        overflowY={'auto'}
                        className={styles.tabsContainer}
                        width={'100%'}
                        {...mobileProps}
                    >
                        <TabsSelector
                            tab={tab}
                            activeKeys={activeKeys}
                            setTab={setTab}
                        />
                    </Box>
                    <div className={styles.headWrapper}>
                        {/* input search */}
                        <div className={styles.input}>
                            <IconButton
                                aria-label="Menu Button"
                                size="lg"
                                mr={2}
                                icon={<ArtistSearch />}
                                className={styles.inputButton}
                            />
                            <input
                                type="text"
                                placeholder="Search"
                                value={query}
                                onChange={handleChange}
                            />
                        </div>
                        {error && <p className={styles.error}>{error}</p>}
                        {/* input search */}
                        <div className={styles.switch}>
                            <IconButton
                                aria-label="Menu Button"
                                size="lg"
                                mr={2}
                                icon={<ArtistGrig />}
                                onClick={handleListClick}
                                className={
                                    gridList === true
                                        ? styles.active
                                        : styles.noActive
                                }
                            />
                            <IconButton
                                aria-label="Menu Button"
                                size="lg"
                                mr={2}
                                icon={<ArtistList />}
                                onClick={handleGridClick}
                                className={
                                    gridList === false
                                        ? styles.active
                                        : styles.noActive
                                }
                            />
                        </div>
                        <Link
                            href="https://6kdkkh9ypk4.typeform.com/to/SrMtieYp"
                            className={styles.head}
                        >
                            Application for Artists
                            <IconButton
                                aria-label="Menu Button"
                                size="lg"
                                className={styles.icon}
                                mr={2}
                                icon={<ArtistLink />}
                            />
                        </Link>
                    </div>
                    <Flex width={'100%'} flexDirection={'column'} pt={'24px'}>
                        <div
                            className={
                                gridList === false
                                    ? styles.artists
                                    : styles.artistsGrid
                            }
                        >
                            {suggestions.length > 0 && (
                                <>
                                    {suggestions.map((artist, index) => (
                                        <div
                                            className={
                                                gridList === false
                                                    ? styles.artist
                                                    : styles.artistGrid
                                            }
                                            key={index}
                                        >
                                            <PersonCard
                                                person={artist}
                                                link={'/artist/'}
                                                gridList={gridList}
                                            />
                                        </div>
                                    ))}
                                </>
                            )}

                            {suggestions.length == 0 && (
                                <>
                                    {filteredArtists.map((artist, index) => (
                                        <div
                                            className={
                                                gridList === false
                                                    ? styles.artist
                                                    : styles.artistGrid
                                            }
                                            key={index}
                                        >
                                            <PersonCard
                                                person={artist}
                                                link={'/artist/'}
                                                gridList={gridList}
                                            />
                                        </div>
                                    ))}
                                </>
                            )}
                        </div>
                    </Flex>
                </Flex>
            </ContentContainer>
            <Footer mode={'light'} />
        </>
    )
}

export default Artists

// This gets called on every request
export async function getServerSideProps() {
    const artists = await getArtists()
    return { props: { artists: artists || [] } }
}
