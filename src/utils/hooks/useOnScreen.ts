import { RefObject, useEffect, useRef, useState } from 'react'

export default function useOnScreen(
    ref: RefObject<HTMLElement>,
    rootMargin = '200px',
) {
    const [isIntersecting, setIntersecting] = useState(false)
    const observer = useRef<IntersectionObserver>()

    useEffect(() => {
        observer.current = new IntersectionObserver(
            ([entry]) => setIntersecting(entry.isIntersecting),
            {
                threshold: 0,
                rootMargin,
            },
        )
        // @ts-ignore
        observer.current.observe(ref.current)
        return () => observer.current?.disconnect()
    }, [ref, rootMargin])

    return isIntersecting
}
