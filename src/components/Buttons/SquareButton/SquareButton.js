import styles from './SquareButton.module.scss'
import classnames from 'classnames'

export const SquareButton = ({ onClick, text, mode = 'dark', icon = null }) => {
    return (
        <button
            onClick={onClick}
            className={classnames(styles.button, styles[mode])}
        >
            <span className={styles.leftIcon}>{icon}</span>
            <span className={styles.buttonText}>{text}</span>
        </button>
    )
}
