'use client'
import React, { useCallback, useEffect, useState } from 'react'
import { observer } from 'mobx-react'
import { Modal } from '@chakra-ui/modal'
import { EthereumClient } from '@web3modal/ethereum'

import {
    LogInModal,
    RejectedLogin,
    Result,
    SignUpModal,
    VerificationModal,
    FinaliseAccountModal,
} from '@/components/LoginComponent/parts'

import Emitter from '@/utils/eventemitter'

interface IProps {
    chainId: number
    projectId: string
    ethereumClient?: EthereumClient | undefined
}

export enum AuthEvents {
    Start = 'start',
    Verification = 'verification',
    Result = 'result',
    Wallet = 'wallet',
    FinaliseAccount = 'finaliseAccount',
    RejectedLogin = 'rejectedLogin',
}

// const testStepList = [
//     AuthEvents.Start,
//     AuthEvents.Verification,
//     AuthEvents.Result,
//     AuthEvents.FinaliseAccount,
//     AuthEvents.RejectedLogin,
// ]

const LoginComponent = ({}: IProps) => {
    const [openModal, setOpenModal] = useState(false)
    const [isLogin, setIsLogin] = useState(false)
    const [theme, setTheme] = useState<'light' | 'dark'>('light')
    const [stepModal, setStepModal] = useState<AuthEvents>(AuthEvents.Start)

    const [email, setEmail] = useState('')

    const onLoginRequested = useCallback(
        ({
            isAuth,
            theme,
            step,
        }: {
            isAuth: boolean
            theme: 'light' | 'dark'
            step: 'start' | 'close' | 'finalise_account' | 'rejected'
        }) => {
            setOpenModal(true)

            if (step === 'start') {
                setStepModal(AuthEvents.Start)
            } else if (step === 'finalise_account') {
                setStepModal(AuthEvents.FinaliseAccount)
            } else if (step === 'rejected') {
                setStepModal(AuthEvents.RejectedLogin)
            } else if (step === 'close') {
                onCloseModal()
            } else if (step === 'finalise_account') {
                setStepModal(AuthEvents.FinaliseAccount)
            }
            setIsLogin(isAuth)
            setTheme(theme)
        },
        [],
    )

    const onWallet = async () => {
        onCloseModal()
        Emitter.emit('open-modal-wallet', true)
    }

    useEffect(() => {
        Emitter.on('login', onLoginRequested)
        return () => {
            Emitter.off('login', onLoginRequested)
        }
    }, [onLoginRequested])

    const onCloseModal = useCallback(() => {
        setOpenModal(false)
        setStepModal(AuthEvents.Start)
        setEmail('')
        setTheme('light')
        Emitter.emit('removeLoading')
    }, [setOpenModal])

    return (
        <Modal isOpen={openModal} onClose={onCloseModal} motionPreset="none">
            {/*<TestStepList*/}
            {/*    isLogin={isLogin}*/}
            {/*    setStepModal={setStepModal}*/}
            {/*    testStepList={testStepList}*/}
            {/*    setSuccess={() => false}*/}
            {/*    setIsSubscribeCheck={() => false}*/}
            {/*/>*/}
            {isLogin ? (
                <>
                    {stepModal === AuthEvents.Start && (
                        <LogInModal
                            email={email}
                            setEmail={setEmail}
                            theme={theme}
                            onWalletEvent={onWallet}
                            onCloseModal={onCloseModal}
                            setIsLogin={setIsLogin}
                            setStepModal={setStepModal}
                        />
                    )}
                </>
            ) : (
                <>
                    {stepModal === AuthEvents.Start && (
                        <SignUpModal
                            email={email}
                            theme={theme}
                            setEmail={setEmail}
                            setStepModal={setStepModal}
                            onCloseModal={onCloseModal}
                            onWalletEvent={onWallet}
                            setIsLogin={setIsLogin}
                        />
                    )}
                </>
            )}
            {stepModal === AuthEvents.RejectedLogin && (
                <RejectedLogin
                    theme={theme}
                    setStepModal={setStepModal}
                    onCloseModal={onCloseModal}
                />
            )}
            {stepModal === AuthEvents.Verification && (
                <VerificationModal
                    theme={theme}
                    email={email}
                    onCloseModal={onCloseModal}
                />
            )}
            {stepModal === AuthEvents.FinaliseAccount && (
                <FinaliseAccountModal
                    email={email}
                    setEmail={setEmail}
                    theme={theme}
                    onCloseModal={onCloseModal}
                    setStepModal={setStepModal}
                />
            )}
            {stepModal === AuthEvents.Result && (
                <Result onClose={onCloseModal} />
            )}
        </Modal>
    )
}

export default observer(LoginComponent)
