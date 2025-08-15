import classNames from 'classnames'
import { ArrowIcon } from '@/assets'
import styles from './LinkButton.module.scss'
import Link from 'next/link'

interface IProps {
    onClick?: () => void
    href?: string
    label: string
    style?: 'dark' | 'light'
    isExternal?: boolean
}

export const LinkButton = ({
    onClick,
    href,
    label,
    isExternal,
    style = 'light',
}: IProps) => {
    const className = classNames(
        styles.button,
        styles[style],
        isExternal && styles.external,
    )

    if (href) {
        return (
            <Link href={href} className={className}>
                <span>{label}</span>
                <ArrowIcon />
            </Link>
        )
    }

    return (
        <button className={className} onClick={onClick}>
            <span>{label}</span>
            <ArrowIcon />
        </button>
    )
}
