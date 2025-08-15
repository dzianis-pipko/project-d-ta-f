import React from 'react'

export function useInterval(callback: () => void, delay: number | null) {
    const intervalRef = React.useRef<number>()
    const savedCallback = React.useRef<() => void>(callback)

    React.useEffect(() => {
        savedCallback.current = callback
    }, [callback])

    React.useEffect(() => {
        const tick = () => savedCallback.current()
        if (typeof delay === 'number') {
            intervalRef.current = window.setInterval(tick, delay)
            return () => window.clearInterval(intervalRef.current)
        }
    }, [delay])
    return intervalRef
}
