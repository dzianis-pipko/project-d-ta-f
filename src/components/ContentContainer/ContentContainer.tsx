import styles from './ContentContainer.module.scss'
import React from 'react'

export const ContentContainer = ({ children }: React.PropsWithChildren) => {
    return <div className={styles.container}>{children}</div>
}
