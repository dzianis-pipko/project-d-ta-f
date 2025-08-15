import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './HowItWorksSection.module.scss'
import React, { useEffect, useMemo, useState } from 'react'
import clsx from 'clsx'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { SliderArrowLeftMobileIcon, SliderArrowRightMobileIcon } from '@/assets'
import { useInterval } from '@/utils/hooks/useInterval'
import AliceCarousel from 'react-alice-carousel'
import useOnScreen from '@/utils/hooks/useOnScreen'
import Image from 'next/image'

const SLIDE_TIME_MS = 15000
const TICK_MS = 10

export const HowItWorksSection = () => {
    const [active, setActive] = useState(0)
    const { isMobile } = useBreakpoints()
    const [currentSlideProgress, setCurrentSlideProgress] = useState(0)
    const [isPlaying, setIsPlaying] = useState(false)
    const containerRef = React.useRef(null)
    const onScreen = useOnScreen(containerRef, '1px')
    const activeIndex = isMobile
        ? active
        : Math.min(Math.floor(currentSlideProgress / 33), 2)
    const [loaded, setLoaded] = React.useState(false)

    useEffect(() => {
        setLoaded(true)
    }, [])

    useEffect(() => {
        if (onScreen && !isPlaying && !isMobile) {
            setIsPlaying(true)
        }
    }, [onScreen, isPlaying, isMobile])

    useInterval(
        () => {
            setCurrentSlideProgress((prev) => {
                if (prev > 100) {
                    return 0
                } else {
                    return prev + (TICK_MS / SLIDE_TIME_MS) * 100
                }
            })
        },
        !isMobile && isPlaying ? TICK_MS : null,
    )

    const slides = useMemo(
        () => [
            {
                title: 'IMMERSE',
                text: 'Explore unique artworks, from digital sculptures to speculative architecture, AI and generative art, selected by professional curators according to specific criteria.',
                image: '/assets/mainPage/IMMERSE.png',
            },
            {
                title: 'PURCHASE',
                text: 'Acquire the collections by card or crypto and join the community of collectors that shape the future of digital art.',
                image: '/assets/mainPage/PURCHASE.png',
            },
            {
                title: 'ENJOY',
                text: "Benefit from TAEX collector privileges — get access to previews of world's top art fairs, private members events, and collection advisory.",
                image: '/assets/mainPage/ENJOY.png',
            },
        ],
        [],
    )

    const selectedText = slides[activeIndex].text
    const items = useMemo(
        () =>
            slides.map((slide, index) => {
                return (
                    <div key={index} className={styles.slide}>
                        <Image
                            className={styles.image}
                            src={slide.image}
                            alt={'slide'}
                            width={345}
                            height={400}
                            // objectFit="contain"
                            // objectPosition="center"
                        />
                    </div>
                )
            }),
        [slides],
    )
    return (
        <ContentContainer>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.title}>{'HOW IT WORKS'}</span>
                </div>

                <div className={styles.content}>
                    <div className={styles.left}>
                        <span className={styles.title}>
                            {"Collector's Journey"}
                        </span>

                        <div className={styles.blocks}>
                            <div
                                className={styles.blockRedLine}
                                style={{ height: currentSlideProgress + '%' }}
                            ></div>
                            {slides.map((slide, index) => {
                                return (
                                    <div
                                        key={index}
                                        onClick={() => {
                                            setCurrentSlideProgress(index * 33)
                                            setActive(index)
                                        }}
                                        className={clsx(styles.block)}
                                    >
                                        {index === activeIndex && (
                                            <div className={styles.active} />
                                        )}
                                        <div className={styles.blockTitle}>
                                            {slide.title}
                                        </div>
                                        <div className={styles.blockText}>
                                            {slide.text}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        {isMobile && (
                            <div className={styles.blockTextSep}>
                                {selectedText}
                            </div>
                        )}
                    </div>

                    <div className={styles.right}>
                        {!isMobile && slides[activeIndex].image && loaded && (
                            <Image
                                src={slides[activeIndex].image}
                                alt={
                                    'slide image for ' +
                                    slides[activeIndex].title
                                }
                                width={676}
                                height={596}
                                objectFit="cover"
                            />
                        )}
                        {isMobile && (
                            <>
                                <AliceCarousel
                                    key="carousel3"
                                    autoWidth
                                    mouseTracking
                                    disableDotsControls
                                    disableButtonsControls
                                    items={loaded ? items : []}
                                    activeIndex={activeIndex}
                                    onSlideChanged={(e) => {
                                        setActive(e.slide)
                                        setCurrentSlideProgress(0)
                                    }}
                                    ssrSilentMode
                                />
                                {activeIndex > 0 && (
                                    <button
                                        onClick={() => {
                                            setActive((prev) => prev - 1)
                                        }}
                                        className={styles.prevButton}
                                    >
                                        <SliderArrowLeftMobileIcon />
                                    </button>
                                )}
                                {activeIndex < slides.length - 1 && (
                                    <button
                                        onClick={() => {
                                            setActive((prev) => prev + 1)
                                        }}
                                        className={styles.nextButton}
                                    >
                                        <SliderArrowRightMobileIcon />
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>
                <div ref={containerRef}></div>
            </div>
        </ContentContainer>
    )
}
