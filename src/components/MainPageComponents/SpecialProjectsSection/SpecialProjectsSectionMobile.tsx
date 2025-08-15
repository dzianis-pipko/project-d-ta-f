import styles from './SpecialProjectsSectionMobile.module.scss'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Box, Flex } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { LinkButton } from '@/components/Buttons/LinkButton/LinkButton'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AppleSlider } from '@/components/AppleSlider/AppleSlider'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import useOnScreen from '@/utils/hooks/useOnScreen'
import Link from 'next/link'

export const SpecialProjectsSectionMobile = ({
    noTitle,
}: {
    noTitle?: boolean
}) => {
    const router = useRouter()

    const [loaded, setLoaded] = useState(false)
    const containerRef = useRef(null)
    const onScreen = useOnScreen(containerRef, '600px')

    useEffect(() => {
        if (onScreen && !loaded) {
            setLoaded(true)
        }
    }, [loaded, onScreen])

    // TODO: translate if it would be on frontend
    const data = useMemo(
        () => ({
            title:
                'What NFT can do for art.\n' +
                'What art can do for NFT:\n' +
                'A short guide.',
            buttonUrl: '/special_projects/book',
            buttonText: 'Read Now',
            videoUrl: '/assets/collectors_club/sp_video1.mp4',
            videoPoster: '/assets/collectors_club/sp_poster.png',
            overlayImageUrl: '/assets/collectors_club/book.png',
            categoryText: 'taex books',
            protocolImage: 'assets/collectors_club/sp_protocol.png',
            podcastImage: '/assets/collectors_club/sp_podcast_small.png',
            podcastVideo: '/assets/collectors_club/content.mp4',
        }),
        [],
    )

    const options = useMemo(() => {
        return {
            poster: data.videoPoster,
            sources: [
                {
                    src: data.videoUrl,
                    type: 'video/mp4',
                    selected: true,
                },
            ],
            aspectRatio: '16:9',
            autoplay: 'muted',
            preload: 'auto',
        }
    }, [data])

    return (
        <div ref={containerRef} className={styles.container}>
            <ContentContainer>
                <Flex flexDirection="column" width={'100%'}>
                    {!noTitle && (
                        <Flex flexDirection={'column'}>
                            <Box>
                                {/* TODO: translate */}
                                <h2>
                                    <span className={styles.titleRomana}>
                                        Special Projects.
                                    </span>
                                    <br />
                                    Every month.
                                </h2>
                            </Box>

                            <Flex mt={'12px'} height={'100%'}>
                                <LinkButton
                                    // TODO: add url
                                    onClick={() => router.push('/')}
                                    // TODO: translate
                                    label={'Become a partner'}
                                    style={'dark'}
                                    isExternal
                                />
                            </Flex>
                        </Flex>
                    )}

                    <Box mt={'40px'} height={393}>
                        <AppleSlider
                            offset={18}
                            slides={
                                <>
                                    <Link
                                        href={'/special_projects/book'}
                                        className={styles.book}
                                    >
                                        <Flex
                                            flexDirection={'column'}
                                            alignItems={'center'}
                                            justifyContent={'center'}
                                            width={'100%'}
                                            height={'100%'}
                                        >
                                            {loaded && (
                                                <Video
                                                    options={options}
                                                    className={styles.video}
                                                />
                                            )}

                                            <div
                                                className={
                                                    styles.contentOverlay
                                                }
                                            >
                                                {/* TODO: translate*/}
                                                <h4 className={styles.category}>
                                                    {data.categoryText}
                                                </h4>
                                                <h3 className={styles.title}>
                                                    {data.title}
                                                </h3>

                                                <div
                                                    className={
                                                        styles.bookContainer
                                                    }
                                                >
                                                    {loaded && (
                                                        <img
                                                            src={
                                                                '/assets/collectors_club/book.png'
                                                            }
                                                            alt={data.title}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </Flex>
                                    </Link>

                                    <div className={styles.protocol}>
                                        <Flex
                                            flexDirection={'column'}
                                            alignItems={'center'}
                                            justifyContent={'center'}
                                            width={'100%'}
                                            height={'100%'}
                                        >
                                            <div
                                                className={
                                                    styles.contentOverlay
                                                }
                                            >
                                                {/* TODO: translate*/}
                                                <h4 className={styles.category}>
                                                    {'TAEX PROTOCOL'}
                                                </h4>
                                                <h3 className={styles.title}>
                                                    {'©NFT Licenses'}
                                                </h3>
                                            </div>
                                            {loaded && (
                                                <img
                                                    src={data.protocolImage}
                                                    alt={'protocol'}
                                                />
                                            )}
                                        </Flex>
                                    </div>

                                    <Link
                                        href={'/collectorsclub'}
                                        className={styles.podcast}
                                    >
                                        <Flex
                                            flexDirection={'column'}
                                            alignItems={'center'}
                                            justifyContent={'center'}
                                            width={'100%'}
                                            height={'100%'}
                                        >
                                            <div
                                                className={
                                                    styles.contentOverlay
                                                }
                                            >
                                                {/* TODO: translate*/}
                                                <h4 className={styles.category}>
                                                    {'TCC'}
                                                </h4>
                                                <h3 className={styles.title}>
                                                    {'TAEX Collectors Club'}
                                                </h3>
                                            </div>

                                            {loaded && (
                                                <Video
                                                    options={{
                                                        poster: data.podcastImage,
                                                        sources: [
                                                            {
                                                                src: data.podcastVideo,
                                                                type: 'video/mp4',
                                                                selected: true,
                                                            },
                                                        ],
                                                        autoplay: 'muted',
                                                        preload: 'auto',
                                                    }}
                                                    className={
                                                        styles.podcastVideo
                                                    }
                                                />
                                            )}
                                        </Flex>
                                    </Link>
                                </>
                            }
                        />
                    </Box>
                </Flex>
            </ContentContainer>
        </div>
    )
}
