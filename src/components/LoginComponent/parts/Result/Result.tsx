import React, { useEffect, useState } from 'react'
import cn from 'classnames'
import { Button, Flex } from '@chakra-ui/react'

import ModalWrapper from '../ModalWrapper/ModalWrapeer'
import CustomCheckbox from '@/components/CustomCheckbox'

import useBreakpoints from '@/utils/hooks/useBreakpoints'

import { AuthSuccess, LoaderRing } from '@/assets'

import { appStore } from '@/stores/AppStore'

import styles from '../../LoginComponent.module.scss'
import { updateUserProfile } from '@/utils/auth'

interface Props {
    onClose: () => void
}

const Result: React.FC<Props> = ({ onClose }) => {
    const { isMobile } = useBreakpoints()

    const [isSubscribeNews, setIsSubscribeNews] = useState(false)

    const [showLoader, setShowLoader] = useState(true)
    const [showAuthSuccess, setShowAuthSuccess] = useState(false)

    useEffect(() => {
        const loaderTimer = setTimeout(() => {
            setShowLoader(false)
            setShowAuthSuccess(true)
        }, 800)

        return () => {
            clearTimeout(loaderTimer)
        }
    }, [])

    useEffect(() => {
        if (appStore.currentUser) {
            setIsSubscribeNews(appStore.currentUser?.receive_email_news)
        }
    }, [appStore.currentUser])

    const handleContinue = async () => {
        try {
            await updateUserProfile({ receive_email_news: isSubscribeNews })
        } catch (error) {
            console.log('Error updating user profile', error)
        } finally {
            onClose()
        }
    }

    return (
        <ModalWrapper onClose={onClose} className={styles.wrapper_verification}>
            {/*            <Flex
                w={'100%'}
                justifyContent={'center'}
                alignItems={'center'}
                flexDirection={'column'}
                gap={24}
            >*/}
            <h3 className={cn(styles.modalTitle, styles.modalTitle_result)}>
                Welcome to TAEX
            </h3>
            <Flex
                alignItems={'center'}
                justifyContent={'center'}
                gap={32}
                pt={isMobile ? 101 : 0}
                flexDirection={'column'}
            >
                <p className={cn(styles.text, styles.text_bold)}>
                    {appStore.currentUser?.email || 'EMAIL'}
                </p>
                <div className={styles.loaderWrapper}>
                    <div
                        className={cn(styles.loader, {
                            [styles.loader_opacity]: !showLoader,
                        })}
                    >
                        <LoaderRing />
                    </div>

                    {showAuthSuccess && (
                        <div
                            className={cn(
                                styles.authSuccess,
                                styles.authSuccess_visibly,
                            )}
                        >
                            <AuthSuccess />
                        </div>
                    )}
                </div>
            </Flex>
            <Flex
                w={'100%'}
                justifyContent={'center'}
                alignItems={'center'}
                flexDirection={'column'}
                gap={24}
                mt={isMobile ? 'auto' : 0}
            >
                <div className={styles.checkboxBlock}>
                    <CustomCheckbox
                        isChecked={isSubscribeNews}
                        onToggle={() =>
                            setIsSubscribeNews((prevState) => !prevState)
                        }
                        w={isMobile ? 12 : 16}
                        h={isMobile ? 12 : 16}
                    />
                    <p className={cn(styles.checkboxText)}>
                        I want to receive TAEX newsletters and get access to
                        exclusive sales.
                    </p>
                </div>
                <Button
                    className={cn(styles.btn, styles.btn_result)}
                    onClick={handleContinue}
                    w={'100%'}
                >
                    CONTINUE
                </Button>
            </Flex>
            {/*</Flex>*/}
        </ModalWrapper>
    )
}

export default Result
