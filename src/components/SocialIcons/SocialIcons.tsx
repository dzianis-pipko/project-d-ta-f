import { InstagramIcon, ThreadsIcon, TwitterIconSmall } from '@/assets'
import styles from './SocialIcons.module.scss'
import clsx from 'clsx'

export const SocialIcons = ({ small }: { small?: boolean }) => {
    return (
        <div className={clsx(styles.container, small ? styles.small : '')}>
            <a href={'https://www.threads.net/@taex_com'}>
                <ThreadsIcon />
            </a>
            <a href={'https://instagram.com/taex_com'}>
                <InstagramIcon />
            </a>
            <a href={'https://twitter.com/taex_com'}>
                <TwitterIconSmall />
            </a>
        </div>
    )
}
