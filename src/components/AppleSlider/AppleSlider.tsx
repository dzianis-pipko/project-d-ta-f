import styles from './AppleSlider.module.scss'
import { AppleSliderArrowRightIcon } from '@/assets'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { Box } from '@chakra-ui/react'

interface AppleSliderProps {
    slides: React.ReactNode
    offset?: number
    height?: number
}

export const AppleSlider = ({
    slides,
    height,
    offset = 24,
}: AppleSliderProps) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const [scrollPos, setScrollPos] = useState(0)
    const [scrollWidth, setScrollWidth] = useState(0)
    const [currentSlide, setCurrentSlide] = useState(0)
    const { isMobile } = useBreakpoints()

    useEffect(() => {
        if (trackRef.current) {
            setScrollWidth(
                trackRef.current.scrollWidth - trackRef.current.clientWidth,
            )
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const prevItem = useCallback(() => {
        if (!trackRef.current) return
        const slideWidth = containerRef.current?.clientWidth || 1
        const left = (currentSlide - 1) * (slideWidth + offset)
        trackRef.current.scrollTo({ left, behavior: 'smooth' })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentSlide])

    const nextItem = useCallback(() => {
        if (!trackRef.current) return
        const slideWidth = containerRef.current?.clientWidth || 1
        const left = (currentSlide + 1) * (slideWidth + offset)
        trackRef.current.scrollTo({ left, behavior: 'smooth' })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentSlide])

    return (
        <Box ref={containerRef} className={styles.container} height={height}>
            <AppleSliderArrowRightIcon
                style={{
                    opacity: scrollPos > 20 ? 1 : 0,
                    display: isMobile ? 'none' : 'initial',
                }}
                onClick={prevItem}
            />

            <div
                className={styles.track}
                ref={trackRef}
                onScroll={(e) => {
                    setScrollPos(e.currentTarget.scrollLeft)

                    const slideWidth = containerRef.current?.clientWidth || 1
                    const currentSlide = Math.floor(
                        e.currentTarget.scrollLeft / slideWidth,
                    )
                    setCurrentSlide(currentSlide)
                }}
            >
                {slides}
            </div>

            <AppleSliderArrowRightIcon
                style={{
                    opacity: scrollPos >= scrollWidth ? 0 : 1,
                    display: isMobile ? 'none' : 'initial',
                }}
                onClick={nextItem}
            />
        </Box>
    )
}
