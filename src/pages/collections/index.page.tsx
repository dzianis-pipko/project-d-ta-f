import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styles from './Collections.module.scss'
import useBreakpoints from '../../utils/hooks/useBreakpoints'
import HeaderNavigation from '../../components/HeaderNavigation/HeaderNavigation'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Footer } from '@/components/Footer/Footer'
import { Box, Flex } from '@chakra-ui/react'
import { FilterNavBar } from '@/components/FilterNavBar/FilterNavBar'

import SidebarFilters from '@/components/SidebarFilters/SidebarFilters'
import Spoiler from '@/components/Spoiler/Spoiler'
import CollectionsContent from './components/CollectionsContent'
import { Checkbox } from '@/ui/Checkbox'
import { Tag } from '@/ui/Tag'
import { CollectionTokens, getCollections, getFilters } from '@/api/collections'
import axios, { isCancel } from 'axios'
import { usePathname, useSearchParams } from 'next/navigation'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import debounce from 'lodash/debounce'
import { Artist, getArtists, getCurators, Person } from '@/api/authors'
import { ArrowDown } from '@/assets'

/* import { getFavorites } from '@/api/profile'
import { addToFavorites } from '@/api/favorites'
 */
interface IProps {
    // collections: {
    //     data: CollectionTokens[]
    //     total: number
    // }
    collections: { data: CollectionTokens[] }
    artists: Artist[]
    curators: Person[]
    favorites?: any[]
    filters: FiltersResponse
}

export interface CollectionFormValues {
    status: Record<string, boolean>
    genre: string[]
    currency: Record<string, boolean>
    media: Record<string, boolean>
    editions: Record<string, boolean>
    artists?: string[]
    curators?: string[]
    sortby?: string[]
}

export interface FiltersResponse {
    attributes: string[]
    currency: string[]
    edition: string[]
    genre: string[]
    media: string[]
    'price-max': string[]
    'price-min': string[]
    status: string[]
}

const Collections = ({ artists, curators, filters, collections }: IProps) => {
    const { isMobile } = useBreakpoints()
    const [isMenuOpen, setIsMenuOpen] = useState(isMobile ? false : true)
    const [isGrid, setIsGrid] = useState(true)
    const [isLoading, setIsLoading] = useState(false)
    const [firstCollectionsData, setFirstCollectionsData] = useState<
        CollectionTokens[]
    >(collections.data)
    const [filteredData, setFilteredData] = useState<CollectionTokens[]>([])
    const [expanded, setExpanded] = useState(false)
    const [page, setPage] = useState(1)

    const pathname = usePathname()
    const searchParams = useSearchParams()

    const pageSize = 12
    const [isVisibleButton, setIsVisibleButton] = useState(false)

    /*     const handleAddToFavorites = async (tokenId: number) => {1
        try {
            await addToFavorites(tokenId)
            // Optionally refresh favorites list or show success message
        } catch (error) {
            console.error('Error adding to favorites:', error)
            // Handle error (show error message etc)
        }
    } */

    const getInitialValues = useCallback(() => {
        const allowedTypes = ['currency', 'edition', 'media', 'status']

        const initialValues = Object.entries(filters).reduce(
            (acc, [typeFilter, nameFilter]) => {
                if (allowedTypes.includes(typeFilter)) {
                    acc[typeFilter] = { [nameFilter]: false }
                }
                return acc
            },
            {},
        ) as CollectionFormValues

        initialValues.artists = []
        initialValues.curators = []
        initialValues.genre = []

        const params = new URLSearchParams(searchParams?.toString())

        const statusParams = params.getAll('status')
        statusParams.forEach((status) => {
            if (status in initialValues.status) {
                initialValues.status[
                    status as keyof typeof initialValues.status
                ] = true
            }
        })

        initialValues.genre = params.getAll('genre')

        const currencyParams = params.getAll('currency')
        currencyParams.forEach((currency) => {
            if (currency in initialValues.currency) {
                initialValues.currency[
                    currency as keyof typeof initialValues.currency
                ] = true
            }
        })

        const mediaParams = params.getAll('media')
        mediaParams.forEach((media) => {
            if (media in initialValues.media) {
                initialValues.media[media as keyof typeof initialValues.media] =
                    true
            }
        })

        const editionParams = params.getAll('edition')
        editionParams.forEach((edition) => {
            if (edition in initialValues.editions) {
                initialValues.editions[
                    edition as keyof typeof initialValues.editions
                ] = true
            }
        })

        initialValues.artists = params.getAll('artist')
        initialValues.curators = params.getAll('curator')

        return initialValues
    }, [searchParams])

    const methods = useForm<CollectionFormValues>({
        defaultValues: getInitialValues(),
    })

    useEffect(() => {
        const newValues = getInitialValues()
        methods.reset(newValues)
    }, [searchParams, methods, getInitialValues])

    const formValues = useWatch<CollectionFormValues>({
        control: methods.control,
    })

    const abortControllerRef = useRef<AbortController | null>(null)

    const fetchFilters = useCallback(
        async (params: string) => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort()
            }

            const controller = new AbortController()
            abortControllerRef.current = controller

            try {
                setIsLoading(true)
                const response = await axios.get(
                    `/api/collections${params ? `?${params}&page=${page}&page_size=${pageSize}` : `?page=${page}&page_size=${pageSize}`}`,
                    {
                        signal: controller.signal,
                        timeout: 5000,
                    },
                )
                setIsVisibleButton(!(response.data.meta.total <= pageSize))
                setExpanded(!response.data.meta.has_next)

                if (expanded) {
                    setFilteredData(response.data.data)
                    setFirstCollectionsData([])
                } else {
                    setFilteredData([...filteredData, ...response.data.data])
                    setFirstCollectionsData([])
                }
            } catch (error) {
                if (!isCancel(error)) {
                    console.error('Error fetching filters:', error)
                }
            } finally {
                if (abortControllerRef.current === controller) {
                    setIsLoading(false)
                }
            }
        },
        [page],
    )

    const debouncedFetchFilters = useMemo(
        () =>
            debounce((params: string) => {
                fetchFilters(params)
            }, 500),
        [fetchFilters],
    )

    const generateFilterParams = useCallback(() => {
        const params = new URLSearchParams()

        Object.entries(formValues.status || {}).forEach(([key, value]) => {
            if (value) params.append('status', key)
        })

        formValues.genre?.forEach((genre: string) => {
            params.append('genre', genre)
        })

        Object.entries(formValues.currency || {}).forEach(([key, value]) => {
            if (value) params.append('currency', key.toUpperCase())
        })

        Object.entries(formValues.media || {}).forEach(([key, value]) => {
            if (value) params.append('media', key)
        })

        Object.entries(formValues.editions || {}).forEach(([key, value]) => {
            if (value) params.append('edition', key)
        })

        formValues.artists?.forEach((artistId: string) => {
            params.append('artist', artistId)
        })

        formValues.curators?.forEach((curatorId: string) => {
            params.append('curator', curatorId)
        })

        return params.toString()
    }, [formValues])

    useEffect(() => {
        if (!formValues) return
        const newParamsString = generateFilterParams()

        window.history.replaceState(
            {},
            '',
            `${pathname}${newParamsString ? '?' + newParamsString : ''}`,
        )

        debouncedFetchFilters(newParamsString)
    }, [formValues, pathname, debouncedFetchFilters, page])

    useEffect(() => {
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort()
            }
            debouncedFetchFilters.cancel()
        }
    }, [debouncedFetchFilters, page])

    // useEffect(() => {
    //     // const params = generateFilterParams()
    //     // debouncedFetchFilters()
    //     setFirstCollectionsData()
    // }, [page])

    const toggleMenu = () => {
        setIsMenuOpen((prevState) => !prevState)
    }

    const handleViewChange = (isGridView: boolean) => {
        setIsGrid(isGridView)
    }

    const handleShowMore = () => {
        setPage((prev) => prev + 1)
    }

    const handleShowLess = () => setPage(1)

    return (
        <FormProvider {...methods}>
            <HeaderNavigation mode={'light'} />

            <Box className={styles.titleWrap} width={'100%'}>
                <ContentContainer>
                    <Flex width={'100%'}>
                        <h1 className={styles.title}>{'Collections'}</h1>
                        {/*  <Button
                            onClick={() => handleAddToFavorites(59)}
                            colorScheme="blue"
                        >
                            Add to Favorites
                        </Button> */}
                    </Flex>
                </ContentContainer>
            </Box>

            <FilterNavBar
                onClick={toggleMenu}
                isMenuOpen={isMenuOpen}
                onViewChange={handleViewChange}
                isGridView={isGrid}
                isCollections={true}
                artists={artists}
                curators={curators}
                register={methods.register}
                control={methods.control}
                formValues={formValues}
            />

            <Box width={'100%'}>
                <ContentContainer>
                    <Flex width={'100%'}>
                        <SidebarFilters
                            isOpen={isMenuOpen}
                            isOpenCahge={toggleMenu}
                            register={methods.register}
                        >
                            <Spoiler title="STATUS" register={methods.register}>
                                {({ register }: any) => (
                                    <Flex flexDirection={'column'} gap={'8px'}>
                                        {filters?.status
                                            .filter(
                                                (status) =>
                                                    status !== 'Uninitialized',
                                            )
                                            .map((status) => (
                                                <Checkbox
                                                    key={status}
                                                    label={status}
                                                    register={register}
                                                    name={`status.${status}`}
                                                />
                                            ))}
                                    </Flex>
                                )}
                            </Spoiler>

                            <Flex
                                w={'100%'}
                                h={1}
                                backgroundColor={'#D8D8D8'}
                            />

                            <Spoiler title="GENRES" register={methods.register}>
                                {({ register }) => (
                                    <Flex flexWrap="wrap" gap="8px">
                                        {filters?.genre.map((genre) => (
                                            <Tag
                                                key={genre}
                                                name={genre}
                                                isSelected={
                                                    formValues?.genre?.includes(
                                                        genre,
                                                    ) || false
                                                }
                                                register={register}
                                            />
                                        ))}
                                    </Flex>
                                )}
                            </Spoiler>

                            <Flex
                                w={'100%'}
                                h={1}
                                backgroundColor={'#D8D8D8'}
                            />

                            <Spoiler
                                title="CURRENCY"
                                register={methods.register}
                            >
                                {({ register }: any) => (
                                    <Flex gap={'16px'}>
                                        {filters?.currency.map(
                                            (currency, index) =>
                                                index === 1 ? null : (
                                                    <Checkbox
                                                        key={currency}
                                                        label={currency}
                                                        register={register}
                                                        name={`currency.${currency.toLowerCase()}`}
                                                    />
                                                ),
                                        )}
                                    </Flex>
                                )}
                            </Spoiler>

                            <Flex
                                w={'100%'}
                                h={1}
                                backgroundColor={'#D8D8D8'}
                            />

                            <Spoiler title="MEDIA" register={methods.register}>
                                {({ register }: any) => (
                                    <Flex flexDirection={'column'} gap={'8px'}>
                                        {filters?.media.map((media) => (
                                            <Checkbox
                                                key={media}
                                                label={media}
                                                register={register}
                                                name={`media.${media}`}
                                            />
                                        ))}
                                    </Flex>
                                )}
                            </Spoiler>

                            <Flex
                                w={'100%'}
                                h={1}
                                backgroundColor={'#D8D8D8'}
                            />

                            <Spoiler
                                title="EDITIONS"
                                register={methods.register}
                            >
                                {({ register }: any) => (
                                    <Flex flexDirection={'column'} gap={'8px'}>
                                        {filters?.edition.map((edition) => (
                                            <Checkbox
                                                key={edition}
                                                label={edition}
                                                register={register}
                                                name={`editions.${edition}`}
                                            />
                                        ))}
                                    </Flex>
                                )}
                            </Spoiler>
                        </SidebarFilters>

                        {isLoading ? (
                            <Flex
                                flex={1}
                                justify="center"
                                align="center"
                                minH="400px"
                            >
                                <Box
                                    position="relative"
                                    width="100%"
                                    height="100%"
                                    opacity={0.7}
                                >
                                    <Box
                                        position="absolute"
                                        top="0"
                                        left="0"
                                        right="0"
                                        bottom="0"
                                        backgroundColor="rgba(255, 255, 255, 0.8)"
                                        zIndex="1"
                                    />
                                    <Flex flexDirection={'column'}>
                                        <CollectionsContent
                                            tokens={collections.data}
                                            isGrid={isGrid}
                                            isMenuOpen={isMenuOpen}
                                        />
                                        {/*  */}
                                        {isVisibleButton && (
                                            <Flex
                                                justifyContent="center"
                                                mt="20px"
                                            >
                                                <Flex
                                                    justifyContent="center"
                                                    mt="20px"
                                                >
                                                    <button
                                                        className={
                                                            styles.showMoreBtn
                                                        }
                                                        onClick={
                                                            expanded
                                                                ? handleShowLess
                                                                : handleShowMore
                                                        }
                                                    >
                                                        <span>
                                                            {expanded
                                                                ? 'Show Less'
                                                                : 'Show More'}
                                                        </span>
                                                        <div
                                                            style={{
                                                                width: '24px',
                                                                height: '24px',
                                                                display: 'flex',
                                                                justifyContent:
                                                                    'center',
                                                                alignItems:
                                                                    'center',
                                                                transform:
                                                                    expanded
                                                                        ? 'rotate(180deg)'
                                                                        : 'rotate(0deg)',
                                                                transition:
                                                                    'transform 0.3s ease',
                                                            }}
                                                        >
                                                            <ArrowDown />
                                                        </div>
                                                    </button>
                                                </Flex>
                                            </Flex>
                                        )}
                                    </Flex>
                                </Box>
                            </Flex>
                        ) : filteredData.length === 0 ? (
                            <Flex
                                flex={1}
                                w={'100%'}
                                justify={'center'}
                                pt={
                                    firstCollectionsData.length === 0
                                        ? '128px'
                                        : '0px'
                                }
                            >
                                {firstCollectionsData.length === 0 ? (
                                    <Box fontSize={'18px'}>
                                        Sorry, there are no results for these
                                        selected parameters
                                    </Box>
                                ) : (
                                    <CollectionsContent
                                        tokens={firstCollectionsData}
                                        isGrid={isGrid}
                                        isMenuOpen={isMenuOpen}
                                    />
                                )}
                            </Flex>
                        ) : (
                            <Flex flexDirection={'column'} width={'100%'}>
                                <CollectionsContent
                                    tokens={filteredData}
                                    isGrid={isGrid}
                                    isMenuOpen={isMenuOpen}
                                />
                                {/*  */}
                                {isVisibleButton && (
                                    <Flex justifyContent="center" mt="20px">
                                        <Flex justifyContent="center" mt="20px">
                                            <button
                                                className={styles.showMoreBtn}
                                                onClick={
                                                    expanded
                                                        ? handleShowLess
                                                        : handleShowMore
                                                }
                                            >
                                                <span>
                                                    {expanded
                                                        ? 'Show Less'
                                                        : 'Show More'}
                                                </span>
                                                <div
                                                    style={{
                                                        width: '24px',
                                                        height: '24px',
                                                        display: 'flex',
                                                        justifyContent:
                                                            'center',
                                                        alignItems: 'center',
                                                        transform: expanded
                                                            ? 'rotate(180deg)'
                                                            : 'rotate(0deg)',
                                                        transition:
                                                            'transform 0.3s ease',
                                                    }}
                                                >
                                                    <ArrowDown />
                                                </div>
                                            </button>
                                        </Flex>
                                    </Flex>
                                )}

                                {/*  */}
                            </Flex>
                            // <CollectionsContent
                            //     tokens={filteredData}
                            //     isGrid={isGrid}
                            //     isMenuOpen={isMenuOpen}
                            // />
                        )}
                    </Flex>
                </ContentContainer>
            </Box>

            <ContentContainer>
                <Box w={'100%'} h={1} background={'#D8D8D8'} mt={64} />
            </ContentContainer>

            <Footer mode={'light'} />
        </FormProvider>
    )
}

export default Collections

export async function getServerSideProps() {
    try {
        const collections = await getCollections(`?page=1&page_size=12`)
        const filters = await getFilters()
        const curators = await getCurators()
        const artists = await getArtists()
        /*         const favorites = await getFavorites() */

        return {
            props: {
                collections: collections || [],
                filters: filters || {},
                curators: curators || [],
                artists: artists || [],
                /*                 favorites: favorites || [], */
            },
        }
    } catch (error) {
        console.error('Error in getServerSideProps:', error)
        return {
            props: {
                collections: [],
                filters: {},
                curators: [],
                artists: [],
                favorites: [],
            },
        }
    }
}
