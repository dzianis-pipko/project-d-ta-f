import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import style from './collection.module.scss'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import { IconButton } from '@chakra-ui/react'
// import { Copy } from '@/assets'
import CollectionTabs from '@/components/CollectionTabs/CollectionTabs'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import {
    getCollection,
    getCollectionTokens,
    ICollection,
} from '@/api/collection'
import { useForm, useWatch } from 'react-hook-form'
import {
    CollectionTokens,
    FiltersResponse,
    getFilters,
} from '@/api/collections'
import axios, { isCancel } from 'axios'
import debounce from 'lodash/debounce'
import { CollectionFormValues } from '@/pages/collections/index.page'
import { usePathname, useSearchParams } from 'next/navigation'
import { CopyArtwork } from '@/assets'

interface TooltipProps {
    label: string
    isVisible: boolean
}

const Tooltip: React.FC<TooltipProps> = ({ label, isVisible }) => {
    return (
        <div className={`${style.tooltip} ${isVisible ? style.visible : ''}`}>
            {label}
        </div>
    )
}

interface IProps {
    filters: FiltersResponse
    curatorsSelectionTokens: { tokens: CollectionTokens[] }
    initialTab: number
    collection: ICollection
    pageId?: number
}

const Collection = ({
    curatorsSelectionTokens,
    collection,
    filters,
}: IProps) => {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const [tab, setTab] = useState<number>(0)
    const [isLoading, setIsLoading] = useState(false)

    const [filteredTokens, setFilteredTokens] = useState<CollectionTokens[]>([])
    const [isCopied, setIsCopied] = useState(false)
    const [expanded, setExpanded] = useState(false)
    const [page, setPage] = useState(1)
    const pageSize = 12
    const [isVisibleButton, setIsVisibleButton] = useState(false)

    const abortControllerRef = useRef<AbortController | null>(null)
    // const { id: idCollection } = router.query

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

    const { control, register, reset } = useForm<CollectionFormValues>({
        defaultValues: getInitialValues(),
    })

    useEffect(() => {
        const newValues = getInitialValues()
        reset(newValues)
    }, [searchParams, getInitialValues])

    const formValues = useWatch<CollectionFormValues>({
        control: control,
    })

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
                    `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/tokens?collection=${collection.id}${params ? `&${params}&page=${page}&page_size=${pageSize}` : `&page=${page}&page_size=${pageSize}`}`,
                    {
                        signal: controller.signal,
                        timeout: 5000,
                    },
                )
                if (response.data.meta.total <= pageSize) {
                    setIsVisibleButton(false)
                } else {
                    setIsVisibleButton(true)
                }
                if (response.data.meta.has_next) {
                    setExpanded(false)
                } else {
                    setExpanded(true)
                }

                if (expanded) {
                    setFilteredTokens(response.data.data)
                } else {
                    setFilteredTokens([
                        ...filteredTokens,
                        ...response.data.data,
                    ])
                }
            } catch (error) {
                if (!isCancel(error)) {
                    console.error('Error fetching filters:', error)
                    setFilteredTokens(curatorsSelectionTokens.tokens)
                }
            } finally {
                if (abortControllerRef.current === controller) {
                    setIsLoading(false)
                }
            }
        },
        [curatorsSelectionTokens.tokens, collection.id, page],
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

    const handleChangeTab = useCallback(
        (index: number) => {
            setTab(index)
            const currentParams = new URLSearchParams(window.location.search)
            const newPath = `${pathname}${currentParams.toString() ? '?' + currentParams.toString() : ''}#tab${index}`
            router.push(newPath, undefined, { shallow: true })
        },
        [router, pathname],
    )

    const debouncedFetchFilters = useMemo(
        () =>
            debounce((params: string) => {
                fetchFilters(params)
            }, 500),
        [fetchFilters],
    )

    useEffect(() => {
        const params = generateFilterParams()
        if (!params && page === 1) {
            debouncedFetchFilters(params)
            return
        }

        debouncedFetchFilters(params)
    }, [formValues, page])

    useEffect(() => {
        const params = generateFilterParams()

        debouncedFetchFilters(params)
    }, [tab])

    useEffect(() => {
        const params = generateFilterParams()
        const hash = window.location.hash || `#tab${tab}`
        const newUrl = `${pathname}${params ? `?${params}` : ''}${hash}`
        window.history.replaceState({}, '', newUrl)
    }, [formValues, pathname, tab])

    useEffect(() => {
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort()
            }
            debouncedFetchFilters.cancel()
        }
    }, [debouncedFetchFilters, page])

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash
            const tabIndex = hash ? parseInt(hash.replace('#tab', '')) : 0
            if (!isNaN(tabIndex) && tabIndex >= 0 && tabIndex <= 2) {
                setTab(tabIndex)
            }
        }

        handleHashChange()
        window.addEventListener('hashchange', handleHashChange)
        return () => window.removeEventListener('hashchange', handleHashChange)
    }, [])

    /*     const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(
                collectionData.blockchain_address,
            )
            setIsCopied(true)
            setTimeout(() => setIsCopied(false), 2000)
        } catch (error) {
            console.error('Failed to copy:', error)
        }
    }

    const shortAddress = `${collectionData.blockchain_address.slice(0, 6)}...${collectionData.blockchain_address.slice(-4)}` */

    const shortenedAddress = `${collection.artists[0].wallet.slice(0, 5)}...${collection.artists[0].wallet.slice(-4)}`

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(collection.artists[0].wallet)
            setIsCopied(true)
            setTimeout(() => setIsCopied(false), 2000)
        } catch (error) {
            console.error('Copy error: ', error)
        }
    }

    const blockchainQuantity = [
        {
            name: 'ARTWORKS',
            secondName: 'ARTWORK',
            quantity: collection.tokens.length,
        },
        {
            name: 'COLLECTORS',
            quantity: collection.collectors_count,
        },
        // {
        //     name: 'ETH SALES',
        //     quantity: collection.sales_amount / 1000,
        // },
    ]

    const handleShowMore = () => {
        setPage((prew) => {
            return prew + 1
        })
    }

    const handleShowLess = () => {
        setPage(1)
    }

    return (
        <>
            <HeaderNavigation mode={'light'} />
            <div className={style.collection}>
                <ContentContainer>
                    <div className={style.wrapper}>
                        <div className={style.content}>
                            <div className={style.head}>
                                <div className={style.headImage}>
                                    <img
                                        src={collection.image}
                                        alt={collection.title}
                                        width={undefined}
                                        height={535}
                                    />
                                </div>
                                <div className={style.headContent}>
                                    <div className={style.userInfo}>
                                        <p className={style.date}>
                                            {new Date(collection.date)
                                                .toLocaleString('en-US', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                })
                                                .toUpperCase()}
                                        </p>
                                        <h1 className={style.name}>
                                            {collection.title}
                                        </h1>
                                        <h2 className={style.secondName}>
                                            {collection.artists
                                                .map(
                                                    (item) =>
                                                        `${item.name} ${item.surname}`,
                                                )
                                                .join(', ')}
                                        </h2>
                                        {collection.curators.length > 0 && (
                                            <>
                                                <span className={style.curated}>
                                                    CURATED BY
                                                </span>
                                                <ul className={style.curators}>
                                                    {/* {collection.curators.map(
                                                        (curator, index) => (
                                                            <li key={index}>
                                                                {curator.name}
                                                            </li>
                                                        ),
                                                    )} */}
                                                    {collection.curators.map(
                                                        (curator, index) => (
                                                            <li key={index}>
                                                                {curator.name}
                                                                {index <
                                                                    collection
                                                                        .curators
                                                                        .length -
                                                                        1 &&
                                                                    ', '}
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            </>
                                        )}
                                    </div>
                                    <div className={style.blockchainInfo}>
                                        <ul
                                            className={style.blockchainQuantity}
                                        >
                                            {blockchainQuantity.map(
                                                (item, index) => (
                                                    <li key={index}>
                                                        {item.quantity === 1 ? (
                                                            <>
                                                                <span>
                                                                    {
                                                                        item.quantity
                                                                    }
                                                                </span>
                                                                <p>
                                                                    {
                                                                        item.secondName
                                                                    }
                                                                </p>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <span>
                                                                    {
                                                                        item.quantity
                                                                    }
                                                                </span>
                                                                <p>
                                                                    {item.name}
                                                                </p>
                                                            </>
                                                        )}
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                        <ul className={style.blockchain}>
                                            {collection.blockchain && (
                                                <li>
                                                    <span>BLOCKCHAIN</span>
                                                    <p>
                                                        {collection.blockchain}
                                                    </p>
                                                </li>
                                            )}
                                            {/* {collection.floor_price && (
                                                <li>
                                                    <span>FLOOR PRICE</span>
                                                    <p>
                                                        {collection.floor_price}{' '}
                                                        ETH
                                                    </p>
                                                </li>
                                            )} */}
                                            {collection.artists.length ===
                                                1 && (
                                                <li>
                                                    <span>ADDRESS</span>

                                                    <div
                                                        className={
                                                            style.shortenedAddress
                                                        }
                                                    >
                                                        <p>
                                                            {shortenedAddress}
                                                            {/* 0xbc4...f13d */}
                                                        </p>

                                                        <IconButton
                                                            icon={
                                                                <CopyArtwork />
                                                            }
                                                            onClick={handleCopy}
                                                            aria-label="Copy Address"
                                                            size="sm"
                                                            marginLeft="8px"
                                                        />
                                                        <Tooltip
                                                            label="Copied!"
                                                            isVisible={isCopied}
                                                        />
                                                    </div>
                                                </li>
                                            )}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <CollectionTabs
                                curatorsSelectionTokens={{
                                    tokens: filteredTokens,
                                }}
                                tab={tab}
                                handleChangeTab={handleChangeTab}
                                register={register}
                                filters={filters}
                                formValues={formValues as CollectionFormValues}
                                isLoading={isLoading}
                                collectionData={collection}
                                expanded={expanded}
                                handleShowLess={handleShowLess}
                                handleShowMore={handleShowMore}
                                isVisibleButton={isVisibleButton}
                            />
                        </div>
                        <div className={style.line}></div>
                    </div>
                </ContentContainer>
            </div>
            <Footer mode={'light'} />
        </>
    )
}

export default Collection

export async function getServerSideProps(context) {
    const { id, tab } = context.query

    try {
        const collectionData = await getCollection(Number(id))
        const collectionTokens = await getCollectionTokens(collectionData.id)
        const filters = await getFilters()
        return {
            props: {
                filters: filters,
                curatorsSelectionTokens: {
                    tokens: collectionTokens,
                },
                initialTab: tab ? Number(tab) : 0,
                collection: collectionData,
                pageId: id,
            },
        }
    } catch (error) {
        return {
            notFound: true,
        }
    }
}
