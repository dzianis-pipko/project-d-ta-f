import React from 'react'
import styles from './Button.module.scss'
import classNames from 'classnames'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode
    variant: 'primary' | 'secondary'
    className?: string
}

const Button = ({
    children,
    variant = 'primary',
    className,
    ...props
}: ButtonProps) => {
    const buttonClass = classNames(styles.button, styles[variant], className)

    return (
        <button className={buttonClass} {...props}>
            {children}
        </button>
    )
}

export default Button
