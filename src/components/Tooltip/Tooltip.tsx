import { useState } from 'react'
import styles from './Tooltip.module.scss'

type TooltipProps = {
    label: string
    children: React.ReactNode
}

const Tooltip: React.FC<TooltipProps> = ({ label, children }) => {
    const [visible, setVisible] = useState(false)

    const showTooltip = () => setVisible(true)
    const hideTooltip = () => setVisible(false)

    return (
        <div
            className={styles.tooltipWrapper}
            onMouseEnter={showTooltip}
            onMouseLeave={hideTooltip}
        >
            {children}
            {visible && <div className={styles.tooltip}>{label}</div>}
        </div>
    )
}

export default Tooltip
