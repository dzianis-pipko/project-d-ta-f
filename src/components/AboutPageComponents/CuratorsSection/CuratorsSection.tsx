import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './CuratorsSection.module.scss'
import React, { useMemo } from 'react'
import { Flex } from '@chakra-ui/react'

import { PersoneCard } from '@/components/PersoneCard/PersoneCard'
import { ICuratorsProps, advisors, curators } from '@/utils/aboutNewData'
import { TitleComponent } from '@/components/TitleComponent/TitleComponent'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'

import 'swiper/css/scrollbar'
import { ArrowLeft, ArrowRight } from '@/assets'
import { Navigation } from 'swiper/modules'

const PlaceholderCard = () => <div className={styles.placeholder} />

export const CuratorsSection = () => {
    const { isMobile } = useBreakpoints()

    const chunkedAdvisors: ICuratorsProps[][] = []
    for (let i = 0; i < curators.length; i += isMobile ? 2 : 4) {
        chunkedAdvisors.push(curators.slice(i, i + (isMobile ? 2 : 4)))
    }

    const advicorsCards = useMemo(() => {
        return curators.map(({ id, image, title, desc }: ICuratorsProps) => {
            return (
                <SwiperSlide key={id}>
                    <div className={styles.itemMobile}>
                        <PersoneCard image={image} title={title} desc={desc} />
                    </div>
                </SwiperSlide>
            )
        })
    }, [])

    if (advisors.length === 0) return null
    return (
        <div className={styles.container}>
            <ContentContainer>
                <Flex direction={'column'} w={'100%'}>
                    <TitleComponent title={'CURATORS'} isButtonLink={false} />
                    {!isMobile && (
                        <div className={styles.tokenContainer}>
                            <Swiper
                                modules={[Navigation]}
                                navigation={{
                                    prevEl: '.swiper-button-prev',
                                    nextEl: '.swiper-button-next',
                                }}
                                pagination={{ clickable: true }}
                                spaceBetween={128}
                                slidesPerView={4}
                                breakpoints={{
                                    0: {
                                        slidesPerView: 1,
                                    },
                                    620: {
                                        slidesPerView: 2,
                                    },
                                    1024: {
                                        slidesPerView: 3,
                                    },
                                    1200: {
                                        slidesPerView: 4,
                                    },
                                }}
                            >
                                {advicorsCards}
                                <div
                                    className={`swiper-button-prev ${styles.prevButton}`}
                                >
                                    <ArrowLeft />
                                </div>
                                <div
                                    className={`swiper-button-next ${styles.nextButton}`}
                                >
                                    <ArrowRight />
                                </div>
                            </Swiper>
                        </div>
                    )}
                    {isMobile && (
                        <Flex direction={'column'} gap={isMobile ? 32 : 64}>
                            {chunkedAdvisors.map((chunk, chunkIndex) => {
                                const isLastChunk =
                                    chunkIndex === chunkedAdvisors.length - 1

                                const placeholdersNeeded =
                                    isLastChunk &&
                                    chunk.length > 0 &&
                                    chunk.length < (isMobile ? 2 : 4)
                                        ? (isMobile ? 2 : 4) - chunk.length
                                        : 0

                                return (
                                    <Flex
                                        key={chunkIndex}
                                        justifyContent={'space-between'}
                                        gap={16}
                                    >
                                        {chunk.map(
                                            ({ id, image, title, desc }) => (
                                                <div
                                                    className={styles.item}
                                                    key={id}
                                                >
                                                    <PersoneCard
                                                        image={image}
                                                        title={title}
                                                        desc={desc}
                                                    />
                                                </div>
                                            ),
                                        )}
                                        {Array.from({
                                            length: placeholdersNeeded,
                                        }).map((_, index) => (
                                            <PlaceholderCard
                                                key={`placeholder-${index}`}
                                            />
                                        ))}
                                    </Flex>
                                )
                            })}
                        </Flex>
                    )}
                </Flex>
            </ContentContainer>
        </div>
    )
}
