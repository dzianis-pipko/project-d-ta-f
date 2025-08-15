import styles from './AvailableBadge.module.scss'
import cn from 'classnames'

export const AvailableBadge = ({
    // available,
    isArtwork,
    status,
}: {
    available?: boolean
    isArtwork?: boolean
    status: string
}) => {
    const statusText = () => {
        if (status === 'Available') {
            return <div className={styles.greenDot} />
        } else if (status === 'Sold Out' || status === 'Uninitialized') {
            return <div className={styles.redDot} />
        } else if (status === 'Upcoming') {
            return <div className={styles.grayDot} />
        }
    }

    return (
        <div className={cn(styles.badge, isArtwork && styles.badgeArtwork)}>
            {statusText()}
            {/* {status ? (
                <div className={styles.greenDot} />
            ) : (
                <div className={styles.redDot} />
            )} */}
            <span className={styles.text}>
                {/* {available ? 'Available' : 'Sold Out'} */}
                {status}
            </span>
        </div>
    )
}
