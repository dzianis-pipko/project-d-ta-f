export const dropIsCurrent = (drop: { startAt: number }) => {
    const nowSeconds = Date.now() / 1000
    return (
        drop.startAt < nowSeconds &&
        drop.startAt > nowSeconds - 60 * 60 * 24 * 30
    )
}

// or upcoming
export const dropIsFuture = (drop: { startAt: number }) => {
    const nowSeconds = Date.now() / 1000
    return drop.startAt > nowSeconds
}

export function isDarkColorBetter(bgColor: string) {
    return parseInt(bgColor.replace('#', ''), 16) > 0xffffff / 2
}
