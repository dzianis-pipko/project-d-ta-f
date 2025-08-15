import styles from './LanguageSwitcher.module.scss'
import { useTranslation } from 'react-i18next'
import {
    Popover,
    PopoverBody,
    PopoverContent,
    PopoverTrigger,
} from '@chakra-ui/react'
import { useState } from 'react'
import { ArrowRightDownIcon, ChevronDown } from '@/assets/icons'
import classNames from 'classnames'
import useScrollPosition from '@/utils/hooks/useScrollPosition'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

interface LanguageSwitcherProps {
    mode?: 'light' | 'dark'
}

export const LanguageSwitcher = ({ mode = 'dark' }: LanguageSwitcherProps) => {
    const { i18n, t } = useTranslation()
    const [open, setOpen] = useState(false)
    const scrollPosition = useScrollPosition()
    const { isMobile } = useBreakpoints()

    const setCookie = (locale: string) => {
        document.cookie = `NEXT_LOCALE=${locale}; max-age=31536000; path=/`
    }

    const bgColor = mode === 'dark' ? 'black' : 'white'

    if (isMobile) {
        return (
            <div className={styles.mobileContainer}>
                <button
                    onClick={() => setOpen((prev) => !prev)}
                    className={classNames(styles.trigger, styles[mode])}
                >
                    {t('navigation.language')}
                    <ArrowRightDownIcon />
                </button>

                <div
                    style={{ height: !open ? 0 : 'fit-content' }}
                    className={styles.mobileButtonsContainer}
                >
                    <button
                        className={styles.button}
                        onClick={() => {
                            i18n.changeLanguage('en')
                            setCookie('en')
                            setOpen(false)
                        }}
                    >
                        English
                    </button>
                    <button
                        className={styles.button}
                        onClick={() => {
                            i18n.changeLanguage('zh')
                            setCookie('zh')
                            setOpen(false)
                        }}
                    >
                        中文（简体）
                    </button>
                </div>
            </div>
        )
    }
    return (
        <Popover
            isOpen={open}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
        >
            <PopoverTrigger>
                <button className={classNames(styles.trigger, styles[mode])}>
                    {t('navigation.language')}
                    <ChevronDown
                        style={{
                            transform: open ? 'rotate(180deg)' : 'none',
                        }}
                    />
                </button>
            </PopoverTrigger>

            <PopoverContent>
                <PopoverBody>
                    <div
                        style={{
                            background:
                                scrollPosition >= 60 ? bgColor : undefined,
                        }}
                        className={classNames(
                            styles.languageContainer,
                            mode && styles[mode],
                        )}
                    >
                        <button
                            className={styles.button}
                            onClick={() => {
                                i18n.changeLanguage('en')
                                setCookie('en')
                                setOpen(false)
                            }}
                        >
                            English
                        </button>
                        <button
                            className={styles.button}
                            onClick={() => {
                                i18n.changeLanguage('zh')
                                setCookie('zh')
                                setOpen(false)
                            }}
                        >
                            中文（简体）
                        </button>
                    </div>
                </PopoverBody>
            </PopoverContent>
        </Popover>
    )
}
