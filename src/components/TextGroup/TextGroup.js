import styles from './TextGroup.module.scss'

export const TextGroup = ({ title, text, style }) => {
    return (
        <div style={style}>
            <span className={styles.title}>{title}</span>
            <span className={styles.text}>{text}</span>
        </div>
    )
}
