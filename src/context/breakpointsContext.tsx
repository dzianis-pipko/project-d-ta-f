import React, { createContext, useEffect, useState } from 'react'

export const BreakpointsData = createContext({
    isMobile: false,
    isXs: false,
    isSm: false,
    isMd: false,
    isLg: false,
    isSmLg: false,
    isXl: false,
    windowSize: {
        width: 0,
        height: 0,
    },
})

interface WindowSize {
    width: number
    height: number
}

interface IProps {
    isMobile: boolean
}

const breakpoints = {
    xs: 375,
    sm: 810,
    md: 1030,
    // smLg: 1080,
    smLg: 1200,
    lg: 1280,
    mobile: 1031,
}

export function BreakpointsContext({
    children,
    isMobile,
}: React.PropsWithChildren<IProps>) {
    const [windowSize, setWindowSize] = useState<WindowSize>({
        width: isMobile ? 0 : 1030,
        height: 0,
    })

    useEffect(() => {
        function handleResize() {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            })
        }

        if (window) {
            window.addEventListener('resize', handleResize)
            handleResize()
        }

        return () => {
            if (window) {
                window.removeEventListener('resize', handleResize)
            }
        }
    }, [])

    return (
        <BreakpointsData.Provider
            value={{
                isMobile: windowSize.width < breakpoints.mobile,
                isXs: windowSize.width <= breakpoints.xs,
                isSm:
                    windowSize.width > breakpoints.xs &&
                    windowSize.width <= breakpoints.sm,
                isMd:
                    windowSize.width > breakpoints.sm &&
                    windowSize.width <= breakpoints.md,
                isSmLg:
                    windowSize.width > breakpoints.md &&
                    windowSize.width <= breakpoints.smLg,
                isLg:
                    windowSize.width > breakpoints.md &&
                    windowSize.width <= breakpoints.lg,
                isXl: windowSize.width > breakpoints.lg,
                windowSize,
            }}
        >
            {children}
        </BreakpointsData.Provider>
    )
}
