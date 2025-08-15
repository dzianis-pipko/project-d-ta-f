import styles from './DropCardBadge.module.scss'
import { defaultDropColor } from '@/const/defaults'

interface IProps {
    text: string
    color?: string
}

export const DropCardBadge = ({ text, color }: IProps) => {
    return (
        <div
            style={{
                background: (color || defaultDropColor) + '30',
            }}
            className={styles.badge}
        >
            {text}
        </div>
    )
}
