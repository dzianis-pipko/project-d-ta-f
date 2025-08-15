import styles from './Profile.module.scss'
import { appStore } from '../../stores/AppStore'
import { observer } from 'mobx-react'
import axios from 'axios'
import { useCallback, useEffect, useRef, useState } from 'react'
import { loadCurrentUser } from '../../utils/auth'
import { useSearchParams, useRouter } from 'next/navigation'
import HeaderNavigation from '../../components/HeaderNavigation/HeaderNavigation'
import { Box, IconButton } from '@chakra-ui/react'
import { ContentContainer } from '../../components/ContentContainer/ContentContainer'
import useBreakpoints from '../../utils/hooks/useBreakpoints'
import { Footer } from '../../components/Footer/Footer'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { Copy, LoaderRing, Settings, ShareArticle } from '@/assets'
import { tabs } from './const'
import { FilterNavBar } from '@/components/FilterNavBar/FilterNavBar'
// import Emitter from '@/utils/eventemitter'
import {
    getFavorites,
    /* getTokens, getSales, */ FavoriteFilters,
    getTokens,
    getSales,
} from '@/api/profile'
import { Artist, getArtists, getCurators, Person } from '@/api/authors'
import { CollectionTokens } from '@/api/collections'
import { FormProvider, useForm } from 'react-hook-form'
import { CollectionFormValues } from '../collections/index.page'
import { CurrentUserResponse } from '@/types/api'
import { TabContent } from './components/TabContent'

const LogoutButton = dynamic(() => import('./components/LogoutButton'), {
    ssr: false,
})

const ProfilePage = () => {
    const { isMobile } = useBreakpoints()
    const [sumSub, setSumSub] = useState(null)
    const [favorites, setFavorites] = useState<CollectionTokens[]>([])
    const [artists, setArtists] = useState<Artist[]>([])
    const [curators, setCurators] = useState<Person[]>([])
    const [collected, setCollected] = useState<CollectionTokens[]>([])
    const [sales, setSales] = useState<CollectionTokens[]>([])
    const [isLoadingData, setIsLoadingData] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(isMobile ? false : true)
    const [isGrid, setIsGrid] = useState(true)
    const sortBy = ['price Ascending', 'price Descending']
    const [activeTab, setActiveTab] = useState(0)
    const methods = useForm<CollectionFormValues>({
        defaultValues: {
            artists: [],
            curators: [],
            sortby: [],
        },
    })
    const [user, setUser] = useState<CurrentUserResponse | null>(null)
    const interval = useRef()
    const kycState =
        appStore.currentUser?.kycState === 0 && sumSub
            ? 1
            : appStore.currentUser?.kycState

    const formatDate = (date: string) => {
        return new Date(date).toLocaleString('en-US', {
            month: 'long',
            year: 'numeric',
        })
    }

    useEffect(() => {
        const initUser = async () => {
            if (appStore.token) {
                try {
                    const userData = await loadCurrentUser(appStore.token)
                    setUser(userData)
                } catch (error) {
                    console.error('Error loading initial user data:', error)
                }
            }
        }

        initUser()
    }, [])

    useEffect(() => {
        if (kycState === 1) {
            /* @ts-ignore */
            interval.current = setInterval(async () => {
                try {
                    if (appStore.token) {
                        const userData = await loadCurrentUser(appStore.token)
                        setUser(userData)
                    }
                } catch (error) {
                    console.error('Error loading current user:', error)
                }
            }, 5000)
        }

        if (kycState === 2 && interval.current) {
            clearInterval(interval.current)
            setSumSub(null)
        }
        return () => {
            if (interval.current) {
                clearInterval(interval.current)
            }
        }
    }, [kycState])

    const searchParams = useSearchParams()

    //TODO: change!!!
    /* @ts-ignore */
    const search = !!searchParams.get('search')

    useEffect(() => {
        if (search && appStore.token) {
            try {
                void kyc()
            } catch (error) {
                console.error('Error during KYC:', error)
            }
        }
        // eslint-disable-next-line
    }, [appStore.token, search])

    useEffect(() => {
        try {
            void loadTokens()
        } catch (error) {
            console.error('Error loading tokens:', error)
        }
        // eslint-disable-next-line
    }, [appStore.authorized])

    async function loadTokens() {
        if (appStore.authorized) {
            try {
                /* const response = */
                await axios.get(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/user/tokens`,
                    { headers: { Authorization: `Bearer ${appStore.token}` } },
                )
                // setTokens(response.data)
            } catch (error) {
                console.error('Error loading tokens:', error)
            } finally {
                // setLoading(false)
            }
        }
    }

    async function kyc() {
        try {
            const response = await axios.get(
                `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/user/kyc`,
                { headers: { Authorization: `Bearer ${appStore.token}` } },
            )
            setSumSub(response.data)
        } catch (error) {
            console.error('Error during KYC:', error)
        }
    }

    const handleCopy = () => {
        if (user?.wallet) {
            navigator.clipboard
                .writeText(user.wallet)
                .then(() => alert('Wallet address copied to clipboard!'))
                .catch((err) => console.error('Failed to copy: ', err))
        }
    }

    const handleChooseTab = (index: number) => {
        if (activeTab === index) {
            return
        }

        const currentScroll = window.scrollY
        setActiveTab(index)
        // TODO: Find better solution, setActiveTab gives old data.
        setTimeout(() => {
            methods.reset({
                artists: [],
                curators: [],
                sortby: [],
            })
            window.scrollTo(0, currentScroll)
        }, 0)
    }

    const TabTypes = {
        COLLECTED: 0,
        FAVORITES: 1,
        SALES: 2,
    } as const

    const TAB_DATA_HANDLERS = {
        [TabTypes.COLLECTED]: { fetch: getTokens, set: setCollected },
        [TabTypes.FAVORITES]: { fetch: getFavorites, set: setFavorites },
        [TabTypes.SALES]: { fetch: getSales, set: setSales },
    }

    const sortByPrice = (data, isAscending) => {
        return [...data].sort((a, b) => {
            const priceA = parseFloat(a.price) / 1e18
            const priceB = parseFloat(b.price) / 1e18
            return isAscending ? priceA - priceB : priceB - priceA
        })
    }

    const loadTabData = useCallback(
        async (formValues: Partial<CollectionFormValues>) => {
            if (!appStore.token) return

            setIsLoadingData(true)
            try {
                const filters: FavoriteFilters = {
                    artist: formValues?.artists || [],
                    curator: formValues?.curators || [],
                }

                const handler = TAB_DATA_HANDLERS[activeTab]
                let data = await (activeTab === TabTypes.FAVORITES
                    ? handler.fetch(appStore.token, filters)
                    : handler.fetch(appStore.token))

                if (formValues.sortby?.includes('price')) {
                    data = sortByPrice(
                        data,
                        formValues.sortby.includes('Ascending'),
                    )
                }

                handler.set(data)
            } catch (error) {
                console.error('Error loading tab data:', error)
            } finally {
                setIsLoadingData(false)
            }
        },
        [activeTab],
    )

    useEffect(() => {
        loadTabData({})
    }, [])

    useEffect(() => {
        const subscription = methods.watch((formValues) => {
            const currentScroll = window.scrollY
            const params = new URLSearchParams()

            const addParams = (key: string, values: any[] = []) => {
                values.forEach((value) => {
                    if (value) params.append(key, value)
                })
            }

            addParams('artist', formValues.artists)
            addParams('curator', formValues.curators)
            addParams('sortby', formValues.sortby)

            const queryString = params.toString()
            const newUrl = `/profile${queryString ? `?${queryString}` : ''}`

            window.history.replaceState({}, '', newUrl)

            loadTabData(formValues as Partial<CollectionFormValues>)
            window.scrollTo(0, currentScroll)
        })

        return () => subscription?.unsubscribe?.()
    }, [methods, loadTabData, appStore.token])

    useEffect(() => {
        const fetchData = async () => {
            const [artistsData, curatorsData] = await Promise.all([
                getArtists(),
                getCurators(),
            ])
            setArtists(artistsData)
            setCurators(curatorsData)
        }
        fetchData()
    }, [])

    const handleViewChange = (isGridView) => {
        setIsGrid(isGridView)
    }

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev)
    }

    const workCounters = (
        <div className={styles.workCounters}>
            {collected.length === 1 ? (
                <p>
                    <span>{collected.length}</span>
                    ARTWORK
                </p>
            ) : (
                <p>
                    <span>{collected.length}</span>
                    ARTWORKS
                </p>
            )}

            {/*  <div></div> */}
            {/*   <p>
                <span>{sales.length}</span>
                SALES
            </p> */}
        </div>
    )

    return (
        <FormProvider {...methods}>
            <HeaderNavigation mode="light" />
            <Box pt={isMobile ? 80 : 128} pb={isMobile ? 80 : 128}>
                <ContentContainer>
                    <div className={styles.container}>
                        <h2 className={styles.title}>Profile</h2>
                        <div className={styles.head}>
                            <div className={styles.headLeft}>
                                <Image
                                    width={112}
                                    height={112}
                                    className={styles.profileImage}
                                    src={'/assets/images/profile.png'}
                                    alt={'Profile placeholder'}
                                />
                                <div className={styles.headInfo}>
                                    {user && (
                                        <span>
                                            Joined {formatDate(user.created_at)}
                                        </span>
                                    )}
                                    <p>{user?.email}</p>
                                    <div className={styles.buttonWrapper}>
                                        {/*  <Button
                                            variant="unstyled"
                                            className={styles.button}
                                        >
                                            Edit account
                                        </Button> */}
                                        <LogoutButton />
                                    </div>
                                </div>
                                <div className={styles.headHidden}>
                                    <ShareArticle />
                                    <Settings />
                                </div>
                            </div>
                            <div className={styles.headRight}>
                                {workCounters}
                                <span className={styles.walletAddress}>
                                    {user?.wallet &&
                                        `${user.wallet.slice(0, 6)}...${user.wallet.slice(-4)}`}
                                    <IconButton
                                        aria-label="logout"
                                        icon={<Copy />}
                                        onClick={handleCopy}
                                    />
                                </span>
                            </div>
                        </div>
                        <div className={styles.body}>
                            <div className={styles.bodyControl}>
                                <div className={styles.bodyControlWrapper}>
                                    <ul className={styles.bodyTabs}>
                                        {tabs.map((item, index) => (
                                            <li
                                                key={item.id}
                                                className={`${activeTab === index ? styles.activeTab : ''}`}
                                                onClick={() => {
                                                    handleChooseTab(index)
                                                }}
                                            >
                                                {item.name}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className={styles.filterWrapper}>
                                        <FilterNavBar
                                            onClick={toggleMenu}
                                            isMenuOpen={isMenuOpen}
                                            onViewChange={handleViewChange}
                                            isGridView={isGrid}
                                            showSwitch={false}
                                            artists={artists}
                                            curators={curators}
                                            sortBy={sortBy}
                                            register={methods.register}
                                            control={methods.control}
                                        />
                                    </div>
                                </div>
                                <div className={styles.bodySorts}></div>
                            </div>
                            <TabContent
                                activeTab={activeTab}
                                collected={collected}
                                favorites={favorites}
                                sales={sales}
                                isGrid={isGrid}
                                isMenuOpen={isMenuOpen}
                                isLoadingData={isLoadingData}
                            />
                        </div>
                        <div className={styles.bottom}></div>
                    </div>
                </ContentContainer>
            </Box>

            <Footer mode={isMobile ? 'dark' : 'light'} />
        </FormProvider>
    )
}

const ProfilePageWrapper = () => {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const checkAuthorization = async () => {
            if (!appStore.authorized) {
                try {
                    await router.push('/')
                } catch (error) {
                    console.error('Error redirecting to home:', error)
                }
                return
            }
            // if (!appStore.currentUser?.email) {
            //     await router.push('/')
            //     Emitter.emit('login', {
            //         isAuth: false,
            //         theme: 'light',
            //         step: 'finalise_account',
            //     })
            //     return
            // }

            setIsLoading(false)
        }

        checkAuthorization()
    }, [appStore.authorized, appStore.currentUser, router])

    if (isLoading)
        return (
            <div className={styles.wrapper}>
                <div className={styles.loader}>
                    <LoaderRing />
                </div>
            </div>
        )

    return <ProfilePage />
}

export default observer(ProfilePageWrapper)
