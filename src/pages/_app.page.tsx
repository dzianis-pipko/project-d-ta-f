import '@/styles/reset.css'
import '@/styles/globals.scss'
// code highlighting in news
import '@/styles/prism.css'

import type { AppContext, AppProps } from 'next/app'
import App from 'next/app'
import React, { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Head from 'next/head'
import { parse } from 'next-useragent'
import { BreakpointsContext } from '@/context/breakpointsContext'
import { I18nextProvider, useTranslation } from 'react-i18next'
import axios from 'axios'
import { Curator } from '@/api/authors'
import ReactGA from 'react-ga4'
import { useRouter } from 'next/router'
import i18nAppInstance from '../translations/i18n'
import { web3Store } from '@/stores/Web3Store'
import { MetaTags } from '@/components/_meta'
import { usePreserveScroll } from '@/utils/hooks/usePreserveScroll'
import FacebookPixel from '@/components/FacebookPixel'
import CanonicalURL from '@/components/CanonicalUrl/CanonicalUrl'
import { WagmiWrapper } from '@/components/WagmiWrapper/WagmiWrapper'
import NextTopLoader from 'nextjs-toploader'
import { appStore } from '@/stores/AppStore'

const MoonPayProvider = dynamic(
    () => import('@moonpay/moonpay-react').then((mod) => mod.MoonPayProvider),
    { ssr: false },
)

const TRACKING_ID = 'G-5M404F5WEQ'

ReactGA.initialize(TRACKING_ID)

interface IProps {
    isMobile: boolean
    locale: string
    info: {
        network: string
        infuraID: string
        networkID: number
    }
}

const MyApp = ({
    Component,
    pageProps,
    isMobile,
    locale,
    info,
    ethPrice,
}: AppProps & IProps & { ethPrice: number }) => {
    usePreserveScroll()
    const [hasMounted, setHasMounted] = useState(false)

    useEffect(() => {
        appStore.setPrice(ethPrice)
        appStore.loadFavorites()
    }, [ethPrice])

    useEffect(() => {
        setHasMounted(true)
        appStore.hydrateStore()
    }, [])

    const { i18n } = useTranslation()
    const ready = useRef(false)
    const router = useRouter()

    // initial setup
    if (!ready.current) {
        console.log('Initial setup in component')
        web3Store.onApiInfo(info)
        ready.current = true
    }

    useEffect(() => {
        console.log('useEffect for language change called')
        if (i18n.language !== locale) {
            console.log(
                `Language change detected: ${i18n.language} -> ${locale}`,
            )
            void i18n.changeLanguage(locale)
        }
    }, [i18n, locale])

    useEffect(() => {
        const handleRouteChange = (url: any) => {
            console.log('Route change detected', url)
            ReactGA.send({
                hitType: 'pageview',
                page: url,
                title: 'Generic pageview',
            })
        }

        router.events.on('routeChangeStart', handleRouteChange)

        if (typeof window !== 'undefined') {
            console.log('Initial route change handling')
            handleRouteChange(window.location.pathname + window.location.search)
        }
        return () => {
            console.log('Cleaning up route change listener')
            router.events.off('routeChangeStart', handleRouteChange)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <>
            <Head>
                <title>TAEX</title>
                <MetaTags openGraphData={pageProps.openGraphData} />
            </Head>

            <CanonicalURL asPath={router.asPath} />

            <FacebookPixel />

            <I18nextProvider i18n={i18nAppInstance}>
                <BreakpointsContext isMobile={isMobile}>
                    <MoonPayProvider
                        apiKey={process.env.NEXT_PUBLIC_MOONPAY_API_KEY || ''}
                        debug
                    >
                        <NextTopLoader
                            height={2}
                            color={'#D23C35'}
                            initialPosition={0.15}
                            showSpinner={false}
                            shadow={false}
                            zIndex={11}
                        />

                        {hasMounted ? (
                            <WagmiWrapper
                                networkID={info.networkID}
                                infuraID={info.infuraID}
                            >
                                <Component {...pageProps} />
                            </WagmiWrapper>
                        ) : (
                            <Component {...pageProps} />
                        )}
                    </MoonPayProvider>
                </BreakpointsContext>
            </I18nextProvider>
        </>
    )
}

export default MyApp

MyApp.getInitialProps = async (context: AppContext) => {
    try {
        const ctx = await App.getInitialProps(context)
        console.log('getInitialProps called')

        const userAgent = context.ctx.req?.headers['user-agent'] || ''
        const { isMobile } = parse(userAgent)
        console.log('User agent parsed', isMobile)

        // @ts-ignore
        const locale = context.ctx.req?.cookies?.NEXT_LOCALE || 'en'
        console.log('Locale detected', locale)

        const infoResponse = await axios.get<Curator[]>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/info`,
        )

        let ethPrice = 0
        try {
            const response = await axios.get(
                'https://min-api.cryptocompare.com/data/price?fsym=ETH&tsyms=USD',
            )
            ethPrice = response.data.USD
            console.log('ETH price loaded on server: ', ethPrice)
        } catch (error) {
            console.error('Error fetching ETH price: ', error)
        }

        console.log('Info response', infoResponse.data)

        return {
            ...ctx,
            isMobile,
            locale,
            info: infoResponse.data,
            ethPrice,
        }
    } catch (error) {
        console.error('Error in getInitialProps: ', error)
        return {
            isMobile: false,
            locale: 'en',
            info: [],
            ethPrice: 0,
        }
    }
}
