import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './CollectorsBanner.module.scss'
import React, { useEffect, useState } from 'react'
import { Box, Flex } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import Image from 'next/image'
import axios from 'axios'
import { Banner } from '@/api/main'

export const CollectorsBanner = ({ banner }: { banner: Banner }) => {
    const { isMobile } = useBreakpoints()

    const [videoUrl, setVideoUrl] = useState<string>('')
    console.log('videoUrl: ', videoUrl)

    useEffect(() => {
        const fetchVideoUrl = async () => {
            try {
                const response = await axios.get(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api...`,
                )
                const fetchedVideoUrl = response.data.videoUrl
                setVideoUrl(fetchedVideoUrl)
            } catch (error) {
                console.error('Error fetching video:', error)
            }
        }

        fetchVideoUrl()
    }, [])

    const isVideo = false

    return (
        <div className={styles.container}>
            <ContentContainer>
                <Box
                    height={'600px'}
                    width={'100%'}
                    position={'relative'}
                    className={styles.box}
                >
                    <div className={styles.video}>
                        {!isVideo && (
                            <Image
                                className={styles.image}
                                src={banner.media}
                                alt="Collectors banner"
                                width={1376}
                                height={600}
                            />
                        )}

                        {isVideo && (
                            <video
                                muted
                                playsInline
                                preload="auto"
                                loop
                                autoPlay
                                className={styles.videoElement}
                            >
                                {/* {videoUrl && <source src={videoUrl} type='video/mp4' />} */}
                                <source
                                    src={'/assets/maotik/2.mp4'}
                                    type="video/mp4"
                                />
                            </video>
                        )}
                    </div>
                    {isVideo && (
                        <Box
                            position={'absolute'}
                            w={'100%'}
                            h={'100%'}
                            top={0}
                            left={0}
                            backgroundColor={'rgba(0,0,0, .5)'}
                        />
                    )}
                    <Flex
                        className={styles.bannerContent}
                        justifyContent={'center'}
                        alignItems={'center'}
                    >
                        <Flex
                            w={isMobile ? '100%' : 573}
                            h={isMobile ? '100%' : 212}
                            paddingLeft={isMobile ? 20 : '0'}
                            paddingRight={isMobile ? 20 : '0'}
                            flexDirection={'column'}
                            justifyContent={'center'}
                            gap={32}
                        >
                            <Flex
                                flexDirection={'column'}
                                gap={24}
                                alignItems={'center'}
                            >
                                <h2>{banner.main_title}</h2>
                                <p>{banner.sub_title}</p>
                            </Flex>

                            <Flex
                                alignItems={'center'}
                                justifyContent={'center'}
                                width={'100%'}
                            >
                                <a
                                    href="https://6kdkkh9ypk4.typeform.com/to/xMDg1dRa"
                                    target="_blank"
                                    className={styles.sendButton}
                                    type={'submit'}
                                >
                                    {'APPLY NOW'}
                                </a>
                            </Flex>
                        </Flex>
                    </Flex>
                </Box>
            </ContentContainer>
        </div>
    )
}
