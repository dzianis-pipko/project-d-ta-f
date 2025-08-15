import styles from './ProfileButton.module.scss'
import { appStore } from '@/stores/AppStore'
import { observer } from 'mobx-react'
import { useRouter } from 'next/router'
import { useTranslation } from 'react-i18next'
import classNames from 'classnames'
import Emitter from '@/utils/eventemitter'
import { useEffect, useState } from 'react'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import { Flex, IconButton } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { NewProfile } from '@/assets'

interface ProfileButtonProps {
    mode?: 'light' | 'dark'
    onCloseModal: () => void
}

function ProfileButton({ mode = 'dark', onCloseModal }: ProfileButtonProps) {
    const router = useRouter()
    const { t } = useTranslation()
    const [loading, setLoading] = useState(false)
    const { isMobile } = useBreakpoints()

    const onLoginClick = async (isAuth: boolean) => {
        Emitter.emit('login', { isAuth, theme: 'light', step: 'start' })
        Emitter.emit('login-type-event', isAuth)
        setLoading(true)
        onCloseModal()
        setTimeout(() => {
            setLoading(false)
        }, 5000)
    }

    useEffect(() => {
        const removeLoading = () => {
            setLoading(false)
        }

        Emitter.on('removeLoading', removeLoading)

        return () => {
            Emitter.off('removeLoading', removeLoading)
        }
    }, [])

    if (appStore.authorized) {
        return (
            <IconButton
                w={25}
                h={25}
                aria-label="Profile"
                size={'md'}
                icon={<NewProfile />}
                // className={classNames(styles.connectWalletButton, styles[mode])}
                onClick={() => router.push('/profile')}
            />
        )
    }

    return (
        <div className={styles.container}>
            {loading ? (
                t('common.connecting')
            ) : (
                <Flex flexDir={isMobile ? 'row' : 'row'} gap={24}>
                    <button
                        className={classNames(
                            styles.connectWalletButton,
                            styles[mode],
                        )}
                        onClick={() => onLoginClick(true)}
                    >
                        Log In
                    </button>
                    <DefaultButton
                        mode={mode === 'light' ? 'redBlack' : undefined}
                        size={'md'}
                        onClick={() => onLoginClick(false)}
                    >
                        SIGN UP
                    </DefaultButton>
                </Flex>
            )}
        </div>
    )
}

export default observer(ProfileButton)
