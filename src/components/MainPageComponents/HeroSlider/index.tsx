import { HeroSlide } from '@/api/main'
import AliceCarousel from 'react-alice-carousel'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './HeroSlider.module.scss'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import {
    PauseIcon,
    PlayIcon,
    SliderArrowLeftIcon,
    SliderArrowLeftMobileIcon,
    SliderArrowRightIcon,
    SliderArrowRightMobileIcon,
} from '@/assets'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { SliderProgressBar } from '@/components/MainPageComponents/HeroSlider/components/SliderProgressBar'
import { useInterval } from '@/utils/hooks/useInterval'
import Link from 'next/link'
import Image from 'next/image'

const SLIDE_TIME_MS = 5000
export const TICK_MS = 100

interface IHeroSlider extends React.PropsWithChildren {
    slides: HeroSlide[]
}

export const HeroSlider = ({ slides }: IHeroSlider) => {
    const { isMobile, isXl } = useBreakpoints()
    const [activeSlide, setActiveSlide] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)
    const carousel = useRef<AliceCarousel>(null)
    const [currentSlideProgress, setCurrentSlideProgress] = useState(0)
    const [loaded, setLoaded] = React.useState(false)

    useEffect(() => {
        setLoaded(true)
    }, [])

    useInterval(
        () => {
            setCurrentSlideProgress(
                (prev) => prev + (TICK_MS / SLIDE_TIME_MS) * 100,
            )
        },
        isPlaying ? TICK_MS : null,
    )

    useEffect(() => {
        if (currentSlideProgress >= 100) {
            if (activeSlide === slides.length - 1) {
                setCurrentSlideProgress(0)
                setActiveSlide(0)
            } else {
                setCurrentSlideProgress(0)
                setActiveSlide((prev) => prev + 1)
            }
        }
    }, [currentSlideProgress, activeSlide, slides.length])

    const renderSlide = useCallback(
        (slide: HeroSlide, index: number) => {
            const slideContent = (
                <div className={styles.slideContent}>
                    <span className={styles.headline}>{slide.headline}</span>
                    <span className={styles.subline}>{slide.subline}</span>
                    <Link href={slide.buttonUrl}>
                        <DefaultButton>{slide.buttonText}</DefaultButton>
                    </Link>
                </div>
            )
            if (slide.previewVideo) {
                return (
                    <div key={`hero-slide-${index}`} className={styles.slide}>
                        {(loaded || index === 0) && (
                            <video
                                muted
                                autoPlay
                                playsInline
                                src={slide.previewVideo}
                                onEnded={(e) => e.currentTarget.play()}
                            />
                        )}

                        {slideContent}
                    </div>
                )
            }

            return (
                <div key={`hero-slide-${index}`} className={styles.slide}>
                    {(loaded || index === 0) && slide.previewImg && (
                        <Image
                            src={slide.previewImg}
                            alt={'slide'}
                            width={1376}
                            height={600}
                            objectFit="cover"
                            // quality={100}
                        />
                    )}

                    {slideContent}
                </div>
            )
        },
        [loaded],
    )

    const items = useMemo(() => {
        return slides.map(renderSlide)
    }, [slides, renderSlide])

    return (
        <ContentContainer>
            <div className={styles.container}>
                <div className={styles.slideContainer}>
                    {!isMobile && activeSlide > 0 && (
                        <button
                            onClick={() => {
                                setCurrentSlideProgress(0)
                                setActiveSlide((prev) => prev - 1)
                            }}
                            className={styles.prevButton}
                        >
                            {!isXl ? (
                                <SliderArrowLeftMobileIcon />
                            ) : (
                                <SliderArrowLeftIcon />
                            )}
                        </button>
                    )}

                    <AliceCarousel
                        key="carousel"
                        mouseTracking
                        disableDotsControls
                        disableButtonsControls
                        ref={carousel}
                        items={items}
                        activeIndex={activeSlide}
                        onSlideChanged={(e) => {
                            setActiveSlide(e.slide)
                            if (e.type === 'action') {
                                setCurrentSlideProgress(0)
                            }
                        }}
                        ssrSilentMode
                    />

                    {!isMobile && activeSlide < slides.length - 1 && (
                        <button
                            onClick={() => {
                                setCurrentSlideProgress(0)
                                setActiveSlide((prev) => prev + 1)
                            }}
                            className={styles.nextButton}
                        >
                            {!isXl ? (
                                <SliderArrowRightMobileIcon />
                            ) : (
                                <SliderArrowRightIcon />
                            )}
                        </button>
                    )}
                </div>

                <div className={styles.sliderControls}>
                    <button
                        className={styles.playButton}
                        onClick={() => {
                            if (
                                activeSlide === slides.length - 1 &&
                                currentSlideProgress >= 100
                            ) {
                                setActiveSlide(0)
                                setCurrentSlideProgress(0)
                            }
                            setIsPlaying((prev) => !prev)
                        }}
                    >
                        {isPlaying ? <PauseIcon /> : <PlayIcon />}
                    </button>

                    {slides.map((slide, index) => {
                        let progress = 0
                        if (index < activeSlide) {
                            progress = 0
                        }

                        if (index === activeSlide) {
                            progress = currentSlideProgress
                        }

                        return (
                            <SliderProgressBar
                                key={index}
                                progress={progress}
                                onClick={() => {
                                    setActiveSlide(index)
                                    setCurrentSlideProgress(0)
                                }}
                            />
                        )
                    })}
                </div>
            </div>
        </ContentContainer>
    )
}
