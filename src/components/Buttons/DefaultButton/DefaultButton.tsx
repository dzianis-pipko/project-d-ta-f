import styles from './DefaultButton.module.scss'
import clsx from 'clsx'
import { ReactNode } from 'react'

interface IDefaultButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    mode?:
        | 'default'
        | 'grayBlack'
        | 'redBlack'
        | 'transparentRed'
        | 'transparentWhiteRed'
        | 'black'
    size?: 'lg' | 'md'
    children?: ReactNode
}

export const DefaultButton = ({
    children,
    mode = 'default',
    size = 'lg',
    className,
    ...buttonProps
}: IDefaultButton) => {
    return (
        <button
            className={clsx(
                styles.button,
                styles[mode],
                styles[size],
                className,
            )}
            {...buttonProps}
        >
            {children}
        </button>
    )
}
