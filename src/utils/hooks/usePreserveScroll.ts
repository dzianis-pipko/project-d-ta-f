import { useRouter } from 'next/router'
import { useEffect, useRef } from 'react'

export const usePreserveScroll = () => {
    const router = useRouter()
    const scrollPositions = useRef<{ [url: string]: number }>({})
    const isBack = useRef(false)

    useEffect(() => {
        router.beforePopState(() => {
            isBack.current = true
            return true
        })

        const onRouteChangeStart = (url: string) => {
            console.log(`Saving scroll position for ${url}: ${window.scrollY}`)
            scrollPositions.current[url] = window.scrollY
        }

        const onRouteChangeComplete = (url: string) => {
            if (isBack.current && scrollPositions.current[url] !== undefined) {
                console.log(
                    `Restoring scroll position for ${url}: ${scrollPositions.current[url]}`,
                )
                window.scroll({
                    top: scrollPositions.current[url],
                    behavior: 'auto',
                })
            } else {
                console.log(`No saved scroll position for ${url}`)
            }
            isBack.current = false
        }

        router.events.on('routeChangeStart', onRouteChangeStart)
        router.events.on('routeChangeComplete', onRouteChangeComplete)

        return () => {
            router.events.off('routeChangeStart', onRouteChangeStart)
            router.events.off('routeChangeComplete', onRouteChangeComplete)
        }
    }, [router])
}
