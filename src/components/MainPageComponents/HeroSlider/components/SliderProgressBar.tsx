import styles from './SliderProgressBar.module.scss'
import { TICK_MS } from '@/components/MainPageComponents/HeroSlider'

interface ISliderProgressBar {
    progress: number
    onClick: () => void
}
export const SliderProgressBar = ({
    progress,
    onClick,
}: ISliderProgressBar) => {
    return (
        <div className={styles.wrapper} onClick={onClick}>
            <div className={styles.container}>
                <div
                    className={styles.progressBar}
                    style={{
                        width: progress + '%',
                        transition:
                            progress > 0 ? `width ${TICK_MS}ms` : undefined,
                    }}
                />
            </div>
        </div>
    )
}
