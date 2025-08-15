import { useEffect, useRef } from 'react'
import styles from './AnimatedCard.module.scss'

export const AnimatedCard = ({ card, cardAdded, cardRemoved }) => {
    const ref = useRef(null)
    const className = `${styles.card} ${card.class}`

    useEffect(() => {
        const element = ref.current
        cardAdded(element)

        return () => {
            cardRemoved(element)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <div
            ref={ref}
            className={className}
            data-card-id={card.cardId}
            data-thumbnail-mode={card.thumbnailMode}
            data-color={card.color}
            data-splash-color={card.splashColor}
            data-landscape-image={card.landscapeImage}
            data-portrait-image={card.portraitImage}
            data-has-video={card.hasVideo}
            data-landscape-video={card.landscapeVideo}
            data-portrait-video={card.portraitVideo}
        ></div>
    )
}
