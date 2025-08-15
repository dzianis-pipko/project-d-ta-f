import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './VideoSection.module.scss'
import React, { useRef, useState } from 'react'
import { Box, Spinner } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { PlayDarkIcon } from '@/assets'
import { IAboutVideoBanner } from '@/api/about'
import Image from 'next/image'

interface IVideoSection {
    aboutVideoBanner?: IAboutVideoBanner
}

export const VideoSection = ({ aboutVideoBanner }: IVideoSection) => {
    const { isMobile } = useBreakpoints()
    const [isPlaying, setIsPlaying] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const videoRef = useRef<HTMLVideoElement>(null)

    const handlePlayButtonClick = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause()
            } else {
                videoRef.current.play()
            }
            setIsPlaying(!isPlaying)
        }
    }

    const handleMediaLoad = () => {
        setIsLoading(false)
    }

    const handleVideoWaiting = () => {
        setIsLoading(true)
    }

    return (
        <div className={styles.container}>
            <ContentContainer>
                <Box
                    height={isMobile ? '400px' : '600px'}
                    width={'100%'}
                    position={'relative'}
                    className={styles.box}
                >
                    <div className={styles.video}>
                        {isLoading && (
                            <div className={styles.loader}>
                                <Spinner
                                    w={100}
                                    h={100}
                                    size="xl"
                                    color="#000"
                                />
                            </div>
                        )}
                        <video
                            ref={videoRef}
                            poster={aboutVideoBanner?.previewImg}
                            muted
                            playsInline
                            preload={'auto'}
                            loop
                            className={styles.video}
                            onClick={handlePlayButtonClick}
                            onWaiting={handleVideoWaiting}
                            onCanPlayThrough={handleMediaLoad}
                            onPlay={handleMediaLoad}
                            onPlaying={handleMediaLoad}
                        >
                            <source
                                src={aboutVideoBanner?.previewVideo}
                                type="video/mp4"
                            />
                        </video>
                        <Image
                            src={aboutVideoBanner?.previewImg || ''}
                            alt="Video preview"
                            layout="fill"
                            objectFit="cover"
                            style={{ display: 'none' }}
                            onLoadingComplete={handleMediaLoad}
                            onError={handleMediaLoad}
                        />
                    </div>
                    {!isPlaying && (
                        <button
                            className={styles.playButton}
                            onClick={handlePlayButtonClick}
                        >
                            <PlayDarkIcon />
                        </button>
                    )}
                </Box>
            </ContentContainer>
        </div>
    )
}
