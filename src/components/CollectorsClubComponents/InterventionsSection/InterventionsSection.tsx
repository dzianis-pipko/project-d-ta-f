import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './InterventionsSection.module.scss'
import React, { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight } from '@/assets'
import { Flex } from '@chakra-ui/react'
import AliceCarousel from 'react-alice-carousel'
import { CenterSlide } from '@/api/main'

export const InterventionsSection = ({
    centerSlider,
}: {
    centerSlider: CenterSlide[]
}) => {
    const [activeSlide, setActiveSlide] = useState<number>(0)

    const getUrl = () => {
        console.log(process.env.NEXT_PUBLIC_BACKEND_URL)
    }

    useEffect(() => {
        getUrl()
        console.log()
    }, [])

    const interventionsSlides = useMemo(() => {
        return centerSlider.map((slide: CenterSlide) => {
            return (
                <div className={styles.itemMobile} key={slide.id}>
                    <Flex
                        flexDirection={'column'}
                        justifyContent={'center'}
                        alignItems={'center'}
                        gap={50}
                        className={styles.interventionsSlid}
                    >
                        <p>{slide.main_title}</p>
                        <span>{slide.sub_title}</span>
                    </Flex>
                </div>
            )
        })
    }, [centerSlider])

    if (centerSlider.length === 0) return null
    return (
        <div className={styles.container}>
            <ContentContainer>
                <Flex direction={'column'} w={'100%'}>
                    <div className={styles.tokenContainer}>
                        <AliceCarousel
                            key="carouselCurators"
                            autoPlay
                            autoPlayInterval={2500}
                            infinite
                            mouseTracking
                            disableDotsControls
                            activeIndex={activeSlide}
                            onSlideChanged={({ item }) => setActiveSlide(item)}
                            responsive={{
                                0: {
                                    items: 1,
                                    itemsFit: 'fill',
                                },
                                620: {
                                    items: 1,
                                    itemsFit: 'contain',
                                },
                                1024: {
                                    items: 1,
                                    itemsFit: 'contain',
                                },
                                1200: {
                                    items: 1,
                                    itemsFit: 'fill',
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
                                        <ArrowLeft />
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
                                        <ArrowRight />
                                    </button>
                                )
                            }}
                            items={interventionsSlides}
                            ssrSilentMode
                        />
                    </div>
                </Flex>
            </ContentContainer>
        </div>
    )
}
