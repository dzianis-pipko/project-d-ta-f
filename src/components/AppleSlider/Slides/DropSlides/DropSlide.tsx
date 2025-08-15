import styles from '@/components/AppleSlider/Slides/DropSlides/DropSlides.module.scss'
import { Box, Flex } from '@chakra-ui/react'
import { MintingBadge } from '@/components/MainPageComponents/FeaturedDrop/components/MintingBadge/MintingBadge'
import { CreatorBadge } from '@/components/MainPageComponents/FeaturedDrop/components/CreatorBadge/CreatorBadge'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { Drop } from '@/api/drops'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { useState } from 'react'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import Link from 'next/link'

interface DropSlideProps {
    index: number
    filteredDrops: Drop[]
    slideSpacing: number
    drop: Drop
}

export const DropSlide = ({
    index,
    filteredDrops,
    slideSpacing,
    drop,
}: DropSlideProps) => {
    const { translate } = useTranslate()
    const { isMobile } = useBreakpoints()
    const [hovered, setHovered] = useState(false)

    return (
        <Link
            className={styles.slide}
            style={{
                marginRight: `${
                    index + 1 !== filteredDrops.length ? slideSpacing : 0
                }px`,
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            href={getLinkWithSlug(`/drop/upcoming/${drop.id}`, drop)}
        >
            <div
                style={{
                    right: `${slideSpacing}px`,
                }}
                className={styles.slideContent}
            >
                <Flex
                    flexDir={'column'}
                    alignItems={'flex-start'}
                    mt={isMobile ? 'auto' : 'initial'}
                >
                    <MintingBadge
                        count={drop.count}
                        date={drop.startAt}
                        dot={false}
                    />
                    <h1>{translate(drop, 'name')}</h1>
                </Flex>

                <Flex
                    width={isMobile ? '100%' : 'initital'}
                    gap={isMobile ? 7 : 9}
                    alignItems={isMobile ? 'flex-start' : 'flex-end'}
                    mt={isMobile ? '12px' : 0}
                    marginLeft={isMobile ? '-4px' : 'auto'}
                    flexDirection={isMobile ? 'column' : 'row'}
                >
                    {drop.curator.id !== 0 && (
                        <Box>
                            <CreatorBadge
                                title={'Curator'}
                                person={drop.curator}
                            />
                        </Box>
                    )}

                    <Flex
                        rowGap={isMobile ? 7 : 12}
                        flexDirection={'column'}
                        alignItems={isMobile ? 'flex-start' : 'flex-end'}
                    >
                        {drop.artists
                            .sort((a, b) => a.name.length - b.name.length)
                            .map((artist) => (
                                <CreatorBadge
                                    key={artist.id}
                                    person={artist}
                                    title={'Artist'}
                                />
                            ))}
                    </Flex>
                </Flex>
            </div>

            {drop.previewImg && !drop.previewVideo && (
                <img src={drop.previewImg} alt={translate(drop, 'name')} />
            )}
            {drop.previewVideo && (
                <Video
                    options={{
                        poster: drop.previewImg,
                        sources: [
                            {
                                src: drop.previewVideo,
                                type: 'video/mp4',
                                selected: true,
                            },
                        ],
                        autoplay: 'muted',
                        preload: 'auto',
                    }}
                    className={styles.video}
                    hovered={isMobile ? undefined : hovered}
                />
            )}
        </Link>
    )
}
