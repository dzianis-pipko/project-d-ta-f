import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import React, { useEffect, useMemo, useState } from 'react'
import styles from './CollectorsClubSection.module.scss'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import clsx from 'clsx'
import { SliderArrowLeftIcon, SliderArrowRightIcon } from '@/assets'
import { ScrollContainer } from 'react-indiana-drag-scroll'
import { CitySlide } from '@/api/main'
import Link from 'next/link'
import AliceCarousel from 'react-alice-carousel'
import Image from 'next/image'

interface ICollectionsClubSectionProps {
    citySlides: CitySlide[]
}

export const CollectorsClubSection = ({
    citySlides,
}: ICollectionsClubSectionProps) => {
    const [loaded, setLoaded] = React.useState(false)

    useEffect(() => {
        setLoaded(true)
    }, [])
    // filter citySlides if no video and image, sort by place if 0 then last
    const citySlidesToRender = useMemo(() => {
        return citySlides
            .filter((slide) => slide.main)
            .sort((a, b) => a.place - b.place)
    }, [citySlides])

    const [selectedIndex, setSelectedIndex] = useState(() => {
        const activeIndex = citySlidesToRender.findIndex(
            (slide) => slide?.main_active,
        )
        return activeIndex !== -1 ? activeIndex : 0
    })

    useEffect(() => {
        const el = document.getElementById('cities')
        if (el) {
            el.scrollLeft = el.scrollWidth
        }
    }, [])

    function scrollIfNeeded(container: any, element: any, left = true) {
        if (element.offsetLeft < container.scrollLeft) {
            container.scrollLeft = element.offsetLeft + (left ? -22 : 22)
        } else {
            const offsetBottom = element.offsetLeft + element.offsetWidth
            const scrollBottom = container.scrollLeft + container.offsetWidth
            if (offsetBottom > scrollBottom) {
                container.scrollLeft =
                    offsetBottom - container.offsetWidth + (left ? -22 : 22)
            }
        }
    }

    const items = useMemo(() => {
        return citySlidesToRender.map((slide, index) => (
            <div key={index} className={styles.videoContainer}>
                {loaded && (
                    <>
                        {slide.previewVideo ? (
                            <video
                                src={slide.previewVideo}
                                muted
                                autoPlay
                                playsInline
                                loop
                            />
                        ) : (
                            <Image
                                src={slide.previewImg}
                                alt="city"
                                width={1376}
                                height={600}
                                objectFit="cover"
                            />
                        )}
                    </>
                )}

                <div className={styles.content}>
                    <span className={styles.title}>{'Collectors club'}</span>
                    <span className={styles.name}>{slide.headline}</span>
                    <span className={styles.text}>{slide.subline}</span>
                    <Link href={'/collectorsclub'}>
                        <DefaultButton>
                            <span className={styles.joinButtonText}>
                                {'JOIN CLUB'}
                            </span>
                        </DefaultButton>
                    </Link>
                </div>
            </div>
        ))
    }, [citySlidesToRender, loaded])

    if (citySlidesToRender.length === 0) return null

    return (
        <ContentContainer>
            <div className={styles.container}>
                {selectedIndex > 0 && (
                    <button
                        onClick={() => {
                            scrollIfNeeded(
                                document.getElementById('cities'),
                                document.getElementById(
                                    'city-id-' + (selectedIndex - 1),
                                ),
                            )
                            setSelectedIndex((prev) => prev - 1)
                        }}
                        className={styles.prevButton}
                    >
                        <SliderArrowLeftIcon />
                    </button>
                )}

                {selectedIndex < citySlidesToRender.length - 1 && (
                    <button
                        onClick={() => {
                            scrollIfNeeded(
                                document.getElementById('cities'),
                                document.getElementById(
                                    'city-id-' + (selectedIndex + 1),
                                ),
                                false,
                            )
                            setSelectedIndex((prev) => prev + 1)
                        }}
                        className={styles.nextButton}
                    >
                        <SliderArrowRightIcon />
                    </button>
                )}

                <AliceCarousel
                    key="carousel2"
                    mouseTracking
                    disableDotsControls
                    disableButtonsControls
                    items={items}
                    activeIndex={selectedIndex}
                    onSlideChanged={(e) => {
                        scrollIfNeeded(
                            document.getElementById('cities'),
                            document.getElementById('city-id-' + e.slide),
                            false,
                        )
                        setSelectedIndex(e.slide)
                    }}
                    ssrSilentMode
                />

                <div className={styles.whiteLine} />

                <ScrollContainer id={'cities'} className={styles.cities}>
                    {citySlidesToRender.map((ex, index) => {
                        const selected = index === selectedIndex

                        return (
                            <div
                                key={'city-id-' + index}
                                id={'city-id-' + index}
                                className={styles.city}
                            >
                                {selected ? (
                                    <div className={styles.active}>
                                        <div className={styles.line} />
                                        <div className={styles.dot} />
                                        <div className={styles.dotBig} />
                                    </div>
                                ) : (
                                    <div className={styles.dot} />
                                )}
                                <div
                                    onClick={() => setSelectedIndex(index)}
                                    className={clsx(
                                        styles.name,
                                        selected ? styles.selected : '',
                                    )}
                                >
                                    {ex.city}
                                </div>
                            </div>
                        )
                    })}

                    <div className={styles.empty}>
                        <div className={styles.dot}></div>
                        <div className={styles.line} />
                    </div>
                </ScrollContainer>
            </div>
        </ContentContainer>
    )
}
