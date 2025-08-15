import { Token } from '@/api/drops'
import styles from './CuratorsSelection.module.scss'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import AliceCarousel from 'react-alice-carousel'
import { useRouter } from 'next/router'
import React, { useEffect, useMemo, useState } from 'react'
import { SliderArrowLeftMobileIcon, SliderArrowRightMobileIcon } from '@/assets'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { CollectionToken } from '../CollectionToken/CollectionToken'

interface ICuratorsSelection {
    tokens: Token[]
    interactiveWork: Token | null
    isArtwork: boolean
}

export const CuratorsSelection = ({
    tokens,
    isArtwork,
}: ICuratorsSelection) => {
    const [loaded, setLoaded] = useState(false)
    console.log('loaded: ', loaded)
    const { push, query } = useRouter()
    const { isMobile } = useBreakpoints()
    const [activeSlide, setActiveSlide] = useState(0)

    const { idCollection } = query

    useEffect(() => {
        const handleLoad = () => {
            setLoaded(true)
        }

        window.addEventListener('load', handleLoad)
        return () => {
            window.removeEventListener('load', handleLoad)
            setLoaded(false)
        }
    }, [])

    const items = useMemo(() => {
        return tokens?.map((token) => {
            return <CollectionToken key={token.id} token={token} />
        })
    }, [tokens])

    if (tokens?.length === 0) return null

    console.log('tokens', tokens)

    return (
        <ContentContainer>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.title}>
                        {isArtwork ? 'Collection' : "Curators' Selection"}
                    </span>
                    {!isMobile && (
                        <DefaultButton
                            onClick={() =>
                                isArtwork
                                    ? push(`/collection/${idCollection}`)
                                    : push('/collections')
                            }
                            mode={'grayBlack'}
                            size={'md'}
                        >
                            {isArtwork ? 'VIEW COLLECTION' : 'VIEW COLLECTIONS'}
                        </DefaultButton>
                    )}
                    {isMobile && (
                        <DefaultButton
                            onClick={() =>
                                isArtwork
                                    ? push(`/collection/${idCollection}`)
                                    : push('/collections')
                            }
                            mode={'grayBlack'}
                            size={'md'}
                            className={styles.button}
                        >
                            {'View All'}
                        </DefaultButton>
                    )}
                </div>
                {!isMobile && (
                    <div className={styles.tokenContainer}>
                        <AliceCarousel
                            key="carousel1"
                            mouseTracking
                            disableDotsControls
                            activeIndex={activeSlide}
                            responsive={{
                                0: {
                                    items: 1,
                                    itemsFit: 'fill',
                                },
                                620: {
                                    items: 2,
                                    itemsFit: 'contain',
                                },
                                1024: {
                                    items: 3,
                                    itemsFit: 'contain',
                                },
                                1200: {
                                    items: 4,
                                    itemsFit: 'contain',
                                },
                            }}
                            renderPrevButton={({ isDisabled }) => {
                                if (isDisabled) return null
                                return (
                                    <button
                                        onClick={() => {
                                            setActiveSlide((prev) => prev - 1)
                                        }}
                                        className={styles.prevButton}
                                    >
                                        <SliderArrowLeftMobileIcon />
                                    </button>
                                )
                            }}
                            renderNextButton={({ isDisabled }) => {
                                if (isDisabled) return null
                                return (
                                    <button
                                        onClick={() => {
                                            setActiveSlide((prev) => prev + 1)
                                        }}
                                        className={styles.nextButton}
                                    >
                                        <SliderArrowRightMobileIcon />
                                    </button>
                                )
                            }}
                            items={items}
                            ssrSilentMode
                        />
                    </div>
                )}
                {isMobile && (
                    <ul className={styles.mobileContainer}>
                        {items?.map((item, index) => (
                            <li key={index} className={styles.mobileSection}>
                                {item}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </ContentContainer>
    )
}
