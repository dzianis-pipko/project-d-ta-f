import { useTranslation } from 'react-i18next'
import styles from './NavBar.module.scss'
import { observer } from 'mobx-react'
import classNames from 'classnames'
import { Flex } from '@chakra-ui/react'
import { TFunction } from 'i18next'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavBarProps {
    mode?: 'light' | 'dark'
}

export const navBarItems = (t: TFunction<'translation', undefined>) => [
    // {
    //   name: t('navigation.drops'),
    //   path: '/drops',
    // },
    {
        name: t('navigation.collections'),
        path: '/collections',
    },
    {
        name: t('navigation.artists'),
        path: '/artists',
    },
    {
        name: t('navigation.curators'),
        path: '/curators',
    },
    {
        name: t('navigation.collectorsClub'),
        path: '/collectorsclub',
    },
    {
        name: t('navigation.about'),
        path: '/about',
    },
    {
        name: t('navigation.newsfeed'),
        path: '/news',
    },
    {
        name: t('navigation.events'),
        path: '/events',
    },
]

const NavBar = ({ mode = 'dark' }: NavBarProps) => {
    const { t } = useTranslation()
    const pathname = usePathname()

    return (
        <div className={classNames(styles.container, styles[mode])}>
            {navBarItems(t).map((item, index) => {
                const isActive = pathname === item.path
                return (
                    <Flex key={index}>
                        <Link
                            href={item.path}
                            className={classNames(styles.button, {
                                [styles.active]: isActive,
                            })}
                        >
                            {item.name}
                        </Link>
                    </Flex>
                )
            })}
        </div>
    )
}

export default observer(NavBar)
