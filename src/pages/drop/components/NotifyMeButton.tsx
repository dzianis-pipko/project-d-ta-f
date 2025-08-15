import styles from './NotifyMeButton.module.scss'
import { BellIconDark, BellIconWhite } from '@/assets'
import classNames from 'classnames'
import { useTranslation } from 'react-i18next'

interface NotifyMeButtonProps {
    mode?: 'dark' | 'light'
    onClick: () => void
}

export function NotifyMeButton({
    mode = 'dark',
    onClick,
}: NotifyMeButtonProps) {
    const { t } = useTranslation()
    return (
        <button
            onClick={onClick}
            className={classNames(styles.notifyMeButton, styles[mode])}
        >
            {t('common.notifyMe')}
            {mode === 'dark' ? <BellIconWhite /> : <BellIconDark />}
        </button>
    )
}
