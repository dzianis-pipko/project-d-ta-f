import { Drop } from '@/api/drops'
import styles from './DropsDropCard.module.scss'
import { Box, Flex } from '@chakra-ui/react'
import { MintingBadge } from '@/components/MainPageComponents/FeaturedDrop/components/MintingBadge/MintingBadge'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { CreatorBadge } from '@/components/MainPageComponents/FeaturedDrop/components/CreatorBadge/CreatorBadge'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import useOnScreen from '@/utils/hooks/useOnScreen'
import { formatPersonName } from '@/utils/personUtils'

interface DropCardProps {
    drop: Drop
}

const DropsDropCard = ({ drop }: DropCardProps) => {
    const { translate } = useTranslate()
    const { isMobile } = useBreakpoints()

    const ref = useRef<HTMLDivElement>(null)
    const onScreen = useOnScreen(ref, '600px')
    const [loaded, setLoaded] = useState(false)
    const [hovered, setHovered] = useState(false)

    useEffect(() => {
        if (onScreen && !loaded) {
            setLoaded(true)
        }
    }, [loaded, onScreen])

    const options = useMemo(() => {
        return {
            poster: drop.previewImg,
            sources: [
                {
                    src: drop.previewVideo,
                    type: 'video/mp4',
                    selected: true,
                },
            ],
            autoPlay: true,
            preload: 'auto',
        }
    }, [drop])

    if (!drop.previewImg) {
        return null
    }

    return (
        <Box width={'100%'} cursor={'pointer'} ref={ref}>
            <Box
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                height={isMobile ? 437 : '823px'}
                overflow={'hidden'}
            >
                {(onScreen || loaded) && (
                    <Video
                        className={styles.dropVideo}
                        options={options}
                        hovered={isMobile ? undefined : hovered}
                    />
                )}
            </Box>

            <Box mt={'16px'}>
                <MintingBadge
                    date={drop.startAt}
                    count={drop.count}
                    dot={false}
                    mode={'light'}
                    style={
                        isMobile
                            ? {
                                  fontSize: '18px',
                                  lineHeight: '25px',
                              }
                            : undefined
                    }
                />

                <h3 className={styles.title}>{translate(drop, 'name')}</h3>

                <Flex
                    mt={'16px'}
                    gap={'12px'}
                    overflowX={'scroll'}
                    className={styles.creatorContainer}
                >
                    {drop.curator.id !== 0 && (
                        <CreatorBadge
                            title={'Curator'}
                            person={drop.curator}
                            mode={'light'}
                        />
                    )}

                    <div className={styles.artistsContainer}>
                        {drop.artists
                            .sort((a, b) =>
                                formatPersonName(a, translate).length <
                                formatPersonName(b, translate).length
                                    ? 1
                                    : -1,
                            )
                            .map((artist, index) => (
                                <CreatorBadge
                                    key={index}
                                    title={'Artist'}
                                    person={artist}
                                    mode={'light'}
                                    zIndexOnHover={drop.artists.length}
                                    style={{
                                        zIndex: drop.artists.length - index,
                                        right: isMobile ? 0 : -20 * index,
                                        top: 0,
                                        position: isMobile
                                            ? 'initial'
                                            : index === 0
                                              ? 'relative'
                                              : 'absolute',
                                    }}
                                />
                            ))}
                    </div>
                </Flex>
            </Box>
        </Box>
    )
}

export default DropsDropCard
