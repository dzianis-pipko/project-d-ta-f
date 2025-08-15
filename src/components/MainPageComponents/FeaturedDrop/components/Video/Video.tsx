import React, { useEffect, useMemo, useRef, useState } from 'react'
import styles from './Video.module.scss'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

export const Video = ({ options, className, onClick, hovered }: any) => {
    const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(
        null,
    )
    const [canPlayThrough, setCanPlayThrough] = useState<boolean>(false)
    const posterRef = useRef<HTMLImageElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    const [videoCanPlay, setVideoCanPlay] = useState<boolean>(false)
    const { isMobile } = useBreakpoints()

    const selectedSource = useMemo(() => {
        const selected = options.sources.filter((s: any) => s.selected)
        return selected[0] ? selected[0] : null
    }, [options.sources])

    useEffect(() => {
        if (hovered !== undefined && selectedSource?.src) {
            try {
                if (hovered) {
                    if (!videoCanPlay) {
                        setVideoCanPlay(true)
                    }
                    if (!canPlayThrough) {
                        setCanPlayThrough(true)
                    }

                    videoRef.current
                        ?.play()
                        .catch((e) =>
                            console.error(
                                'videoRef.current?.play() error',
                                e,
                                selectedSource,
                            ),
                        )
                } else {
                    videoRef.current?.pause()
                }
            } catch (e) {
                console.log(e)
            }
        }
    }, [
        canPlayThrough,
        hovered,
        selectedSource,
        selectedSource?.src,
        videoCanPlay,
    ])

    useEffect(() => {
        const startPlaying = () => {
            setTimeout(() => {
                videoRef.current?.play()
            }, 0)
        }
        const ref = videoRef.current

        if (options.autoPlay && hovered === undefined) {
            ref?.addEventListener('canplaythrough', startPlaying)
        }

        return () => {
            ref?.removeEventListener('canplaythrough', startPlaying)
        }
    }, [hovered, options.autoPlay, videoCanPlay])

    useEffect(() => {
        setLoadedImage(null)
        preloadPoster(options.poster)
    }, [options.poster])

    useEffect(() => {
        if (!isMobile && hovered === undefined) {
            setVideoCanPlay(false)
            setCanPlayThrough(false)
        }
    }, [isMobile, hovered, selectedSource])

    const preloadPoster = (src?: string) => {
        if (!src) {
            setVideoCanPlay(true)
            return
        }

        setVideoCanPlay(false)
        const img = new Image()
        img.src = src
        img.onload = () => {
            setLoadedImage(img)
            setVideoCanPlay(true)
        }
    }

    return (
        <div
            style={{
                width: '100%',
                height: '100%',
            }}
            className={className}
            onClick={onClick}
        >
            <div className={styles.video}>
                {loadedImage && (
                    <img
                        alt={'video placeholder'}
                        ref={posterRef}
                        src={loadedImage?.src}
                        style={{
                            opacity: loadedImage?.src ? 1 : 0,
                            transition: !canPlayThrough
                                ? 'opacity 1000ms ease-in-out'
                                : 'none',
                        }}
                    />
                )}

                {(videoCanPlay || !options.poster) && selectedSource?.src && (
                    <video
                        ref={videoRef}
                        poster={loadedImage?.src}
                        autoPlay={
                            (options.autoPlay || !!options.autoplay) &&
                            hovered === undefined
                        }
                        muted
                        playsInline
                        onTimeUpdate={() => {
                            if (
                                videoRef.current &&
                                videoRef.current.currentTime > 0.1 &&
                                !canPlayThrough &&
                                hovered === undefined
                            ) {
                                setCanPlayThrough(true)
                            }
                        }}
                        preload={
                            hovered !== undefined ? 'metadata' : options.preload
                        }
                        loop
                        style={{ opacity: canPlayThrough ? 1 : 0 }}
                        key={selectedSource.src}
                    >
                        <source src={selectedSource.src} />
                    </video>
                )}
            </div>
        </div>
    )
}

// export default Video
