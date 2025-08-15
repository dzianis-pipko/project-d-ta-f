import styles from './HeaderNavigation.module.scss'
import {
    CrossMenuIcon,
    HamburgerIcon,
    LogoIcon,
    LogoIconBlack,
    LogoIconRed,
} from '@/assets'
import { useEffect, useMemo, useState } from 'react'
import classNames from 'classnames'
import { observer } from 'mobx-react'
import { useTranslation } from 'react-i18next'
import { useRouter } from 'next/router'
import NavBar, {
    navBarItems,
} from '@/components/HeaderNavigation/components/NavBar/NavBar'
import ProfileButton from '@/components/HeaderNavigation/components/ProfileButton/ProfileButton'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Flex, IconButton } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import Link from 'next/link'
import { SocialIcons } from '@/components/SocialIcons/SocialIcons'
import clsx from 'clsx'

interface HeaderNavigationProps {
    mode?: 'light' | 'dark'
    logo?: 'red' | 'white' | 'black'
}

const HeaderNavigation = ({ mode = 'dark', logo }: HeaderNavigationProps) => {
    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const router = useRouter()
    const { isMobile, isMd } = useBreakpoints()

    useEffect(() => {
        if (typeof document !== 'undefined') {
            document.body.style.overflow = open ? 'hidden' : 'initial'
        }
    }, [open])

    const logoEl = useMemo(() => {
        switch (logo) {
            case 'red':
                return <LogoIconRed />
            case 'black':
                return <LogoIconBlack />
            case 'white':
                return <LogoIcon />
        }

        switch (mode) {
            case 'dark':
                return <LogoIcon />
            case 'light':
                return <LogoIconRed />
        }
    }, [mode, logo])

    return (
        <>
            <div className={classNames(styles.container, styles[mode])}>
                {isMobile ? (
                    <div className={clsx(styles.mobileContainer, styles[mode])}>
                        <div
                            onClick={() => {
                                router.push('/')
                                setOpen(false)
                            }}
                        >
                            {logoEl}
                        </div>

                        <IconButton
                            aria-label="Menu Button"
                            size="lg"
                            mr={2}
                            icon={!open ? <HamburgerIcon /> : <CrossMenuIcon />}
                            onClick={() => setOpen((prev) => !prev)}
                        />
                    </div>
                ) : isMd ? (
                    <ContentContainer>
                        <div className={styles.desktopWrapper}>
                            <div>
                                <ProfileButton
                                    mode={mode}
                                    onCloseModal={() => setOpen(false)}
                                />
                            </div>
                        </div>
                    </ContentContainer>
                ) : (
                    <ContentContainer>
                        <div className={styles.desktopWrapper}>
                            <Link href={'/'} className={styles.logoBox}>
                                {logoEl}
                            </Link>

                            <NavBar mode={mode} />

                            <div>
                                <ProfileButton
                                    mode={mode}
                                    onCloseModal={() => setOpen(false)}
                                />
                            </div>
                        </div>
                    </ContentContainer>
                )}
                {/* {!isMobile ? (
          <ContentContainer>
            <div className={styles.desktopWrapper}>
              <Link href={"/"} className={styles.logoBox}>
                {logoEl}
              </Link>

              <NavBar mode={mode} />

              <div>
                <ProfileButton mode={mode} />
              </div>
            </div>
          </ContentContainer>
        ) : isMd ? (
          <div className={clsx(styles.mobileContainer, styles[mode])}>
            <div className={styles.tabletContainer}>
              <div
                onClick={() => {
                  router.push("/");
                  setOpen(false);
                }}
              >
                {logoEl}
              </div>
              <NavBar mode={mode} />
            </div>
            <IconButton
              aria-label="Menu Button"
              size="lg"
              mr={2}
              icon={!open ? <HamburgerIcon /> : <CrossMenuIcon />}
              onClick={() => setOpen((prev) => !prev)}
            />
          </div>
        ) : (
          <div className={clsx(styles.mobileContainer, styles[mode])}>
            <div
              onClick={() => {
                router.push("/");
                setOpen(false);
              }}
            >
              {logoEl}
            </div>

            <IconButton
              aria-label="Menu Button"
              size="lg"
              mr={2}
              icon={!open ? <HamburgerIcon /> : <CrossMenuIcon />}
              onClick={() => setOpen((prev) => !prev)}
            />
          </div>
        )} */}
                <Flex
                    className={classNames(
                        styles.mobileMenu,
                        styles['mobile' + mode],
                    )}
                    display={!open ? 'none' : 'flex'}
                >
                    <Flex flexDir="column" width={'100%'}>
                        {navBarItems(t).map((item, index) => (
                            <Link
                                key={index}
                                className={styles.mobileMenuItem}
                                href={item.path}
                                onClick={() => {
                                    setOpen(false)
                                }}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Flex
                            mt={'auto'}
                            rowGap={'32px'}
                            flexDirection={'column'}
                        >
                            <ProfileButton
                                mode={mode}
                                onCloseModal={() => setOpen(false)}
                            />
                            <SocialIcons small />
                        </Flex>
                    </Flex>
                </Flex>
            </div>
        </>
    )
}

export default observer(HeaderNavigation)
