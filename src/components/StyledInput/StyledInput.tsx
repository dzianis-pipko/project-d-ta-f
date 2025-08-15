import styles from './StyledInput.module.scss'
import React from 'react'
import classNames from 'classnames'

interface StyledInputProps {
    placeholder: string
    buttonLabel: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onClick: () => void
    successText?: string | null
    inputProps?: React.InputHTMLAttributes<HTMLInputElement>
    mode?: 'dark' | 'light'
}

export const StyledInput = ({
    placeholder,
    buttonLabel,
    value,
    onChange,
    onClick,
    successText,
    mode = 'dark',
    inputProps = {},
}: StyledInputProps) => {
    return (
        <div className={classNames(styles.container, styles[mode])}>
            {successText && (
                <div className={styles.successText}>{successText}</div>
            )}
            <input
                className={styles.input}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                {...inputProps}
            />
            <button onClick={onClick} className={styles.button}>
                {buttonLabel}
            </button>
        </div>
    )
}
