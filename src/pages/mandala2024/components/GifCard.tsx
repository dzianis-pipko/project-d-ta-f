import styles from './GifCard.module.scss'
import { useState } from 'react'
import clsx from 'clsx'

interface GifCardProps {
    gif: number
}
const GifCard = ({ gif }: GifCardProps) => {
    const [hovered, setHovered] = useState(false)

    const imgUrl = `https://cdn72109500.ahacdn.me/gifs/pngs/${gif}.png`
    const gifUrl = `https://cdn72109500.ahacdn.me/gifs/${gif}.gif`

    return (
        <div
            className={clsx(
                styles.container,
                hovered ? styles.hovered : undefined,
            )}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <img
                className={styles.image}
                src={hovered ? gifUrl : imgUrl}
                alt="gif"
            />
            <img
                className={styles.image}
                src={hovered ? gifUrl : imgUrl}
                alt="gif"
            />
        </div>
    )
}

export default GifCard
