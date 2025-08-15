import React from 'react'
import cn from 'classnames'

import { ModalWrapper } from '@/components/LoginComponent/parts'
import { Button } from '@chakra-ui/react'

import styles from '../../LoginComponent.module.scss'
import { appStore } from '@/stores/AppStore'
import { AuthEvents } from '@/components/LoginComponent/LoginComponent'

interface Props {
    theme: 'light' | 'dark'
    onCloseModal: () => void
    setStepModal: React.Dispatch<React.SetStateAction<AuthEvents>>
}

const RejectedLogin: React.FC<Props> = ({
    theme,
    onCloseModal,
    setStepModal,
}) => {
    const handlerAgainOTPEvent = () => {
        if (appStore.authorized && appStore.currentUser?.wallet) {
            setStepModal(AuthEvents.FinaliseAccount)
        } else {
            setStepModal(AuthEvents.Start)
        }
    }

    return (
        <ModalWrapper onClose={onCloseModal} mode={theme}>
            <h3 className={cn(styles.modalTitle, styles.modalTitle_result)}>
                Log in or Sign Up
            </h3>
            <p className={cn(styles.text, styles.text_again)}>
                You interrupted the request. Please try again.
            </p>
            <Button
                className={cn(styles.btn, styles.btn_again)}
                onClick={handlerAgainOTPEvent}
                w={'100%'}
                h={40}
            >
                TRY AGAIN
            </Button>
        </ModalWrapper>
    )
}

export default RejectedLogin
