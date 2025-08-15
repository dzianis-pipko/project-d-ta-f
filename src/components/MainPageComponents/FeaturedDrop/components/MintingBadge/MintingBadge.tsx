import styles from './MintingBadge.module.scss'
import moment from 'moment/moment'
import React, { CSSProperties, useEffect, useState } from 'react'
import classNames from 'classnames'

interface IProps {
    date: number
    count: number
    dot?: boolean
    mode?: string
    style?: CSSProperties
    countStyle?: CSSProperties
}

export const MintingBadge = ({
    date,
    count,
    style,
    countStyle,
    dot = true,
    mode = 'dark',
}: IProps) => {
    const [dateText, setDateText] = useState('')

    useEffect(() => {
        setDateText(moment(date * 1000).format('DD MMMM yy • HH:mm'))
    }, [date])

    return (
        <div
            style={style}
            className={classNames(styles.mintingDate, styles[mode])}
        >
            {dot && <div className={styles.greenDot} />}
            {dateText}
            {count > 0 && (
                <span style={countStyle} className={styles.mintingCount}>
                    {count}
                </span>
            )}
        </div>
    )
}
