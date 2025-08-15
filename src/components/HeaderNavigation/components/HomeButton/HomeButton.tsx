import { useRouter } from 'next/router'
import styles from './HomeButton.module.scss'

interface HomeButtonProps {
    logoEl: React.ReactNode
}

export const HomeButton = ({ logoEl }: HomeButtonProps) => {
    const router = useRouter()

    const onClick = () => router.push('/')

    return (
        <button className={styles.button} onClick={onClick}>
            {logoEl}
        </button>
    )
}
