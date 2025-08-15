import styles from './SpecialProjectsSection.module.scss'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Box, Flex } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { LinkButton } from '@/components/Buttons/LinkButton/LinkButton'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import { ArrowIcon } from '@/assets'
import useOnScreen from '@/utils/hooks/useOnScreen'
import Link from 'next/link'

export const SpecialProjectsSection = ({ noTitle }: { noTitle?: boolean }) => {
    const [bookHovered, setBookHovered] = useState(false)
    const [podcastHovered, setPodcastHovered] = useState(false)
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
                        <Flex>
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

                            <Flex
                                ml={'auto'}
                                height={'100%'}
                                alignItems={'flex-end'}
                                pb={'10px'}
                            >
                                <LinkButton
                                    // TODO: add url
                                    onClick={() => router.push('/')}
                                    label={'Become a partner'}
                                    style={'dark'}
                                    isExternal
                                />
                            </Flex>
                        </Flex>
                    )}

                    <Link
                        className={styles.taexBooks}
                        href={data.buttonUrl}
                        onMouseEnter={() => setBookHovered(true)}
                        onMouseLeave={() => setBookHovered(false)}
                    >
                        <div className={styles.content}>
                            <Flex flexDirection={'column'} gap={'12px'}>
                                <h4 className={styles.category}>
                                    {data.categoryText}
                                </h4>
                                <h3 className={styles.title}>{data.title}</h3>
                            </Flex>

                            <Box mt={'auto'}>
                                <div className={styles.button}>
                                    {data.buttonText}
                                    <ArrowIcon />
                                </div>
                            </Box>
                        </div>

                        {loaded && (
                            <>
                                <Video
                                    options={options}
                                    className={styles.video}
                                    hovered={bookHovered}
                                />

                                <img
                                    className={styles.overlayImage}
                                    src={data.overlayImageUrl}
                                    alt={'book cover'}
                                />
                            </>
                        )}
                    </Link>

                    <Flex mt={'24px'} gap={'24px'}>
                        <div className={styles.protocol}>
                            <Flex flexDirection={'column'}>
                                <div className={styles.contentOverlay}>
                                    {/* TODO: translate*/}
                                    <h4 className={styles.category}>
                                        {'TAEX PROTOCOL'}
                                    </h4>
                                    <h3 className={styles.title}>
                                        {'©NFT Licenses'}
                                    </h3>

                                    <Box mt={'auto'}>
                                        <button
                                            // TODO: add link
                                            onClick={() => router.push('/')}
                                            className={styles.button}
                                        >
                                            {'Join the Waitlist'}
                                            <ArrowIcon />
                                        </button>
                                    </Box>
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
                            className={styles.podcast}
                            href="/collectorsclub"
                            onMouseEnter={() => setPodcastHovered(true)}
                            onMouseLeave={() => setPodcastHovered(false)}
                        >
                            <Flex flexDirection={'column'}>
                                <div className={styles.contentOverlay}>
                                    {/* TODO: translate*/}
                                    <h4 className={styles.category}>{'TCC'}</h4>
                                    <h3 className={styles.title}>
                                        {'TAEX Collectors Club'}
                                    </h3>

                                    <Box mt={'auto'}>
                                        <div
                                            onClick={() =>
                                                router.push('/collectorsclub')
                                            }
                                            className={styles.button}
                                        >
                                            {'Join Now'}
                                            <ArrowIcon />
                                        </div>
                                    </Box>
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
                                        className={styles.podcastVideo}
                                        hovered={podcastHovered}
                                    />
                                )}
                            </Flex>
                        </Link>
                    </Flex>
                </Flex>
            </ContentContainer>
        </div>
    )
}
