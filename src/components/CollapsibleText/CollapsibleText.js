import { useState } from 'react'
import TextTruncate from 'react-text-truncate'
import { useTranslation } from 'react-i18next'
import styles from './CollapsibleText.module.scss'

export const CollapsibleText = ({
    text = '',
    lineCount = 3,
    maxWidth = 590,
}) => {
    const { t } = useTranslation()
    const [collapsed, setCollapsed] = useState(true)
    return (
        <div className={styles.container} style={{ maxWidth }}>
            <TextTruncate
                line={collapsed ? lineCount : false}
                element={'p'}
                truncateText="…"
                text={text}
                textTruncateChild={
                    <span
                        className={styles.collapseButton}
                        onClick={() => setCollapsed((prev) => !prev)}
                    >
                        {t('common.readMore')}
                    </span>
                }
            />
            {!collapsed && (
                <span
                    className={styles.collapseButton}
                    onClick={() => setCollapsed((prev) => !prev)}
                >
                    {t('common.showLess')}
                </span>
            )}
        </div>
    )
}
