import React from 'react'
import { Button, Flex /*Input*/ } from '@chakra-ui/react'
import cn from 'classnames'
// import { upperFirst } from 'lodash'
import { handleGoogleResponse /*sendOtpEmail*/ } from '@/utils/auth'
import { useGoogleLogin } from '@react-oauth/google'

import { ModalWrapper } from '@/components/LoginComponent/parts'
import { AuthEvents } from '@/components/LoginComponent/LoginComponent'

import useBreakpoints from '@/utils/hooks/useBreakpoints'

import { EmailIcon, WalletIcon } from '@/assets'

import styles from './../../LoginComponent.module.scss'

interface Props {
    theme: 'light' | 'dark'
    onCloseModal: () => void

    onWalletEvent: () => void
    email: string
    setStepModal: React.Dispatch<React.SetStateAction<AuthEvents>>
    setIsLogin: React.Dispatch<React.SetStateAction<boolean>>
    setEmail: React.Dispatch<React.SetStateAction<string>>
}

const LoginModal: React.FC<Props> = ({
    theme,
    onCloseModal,
    onWalletEvent,
    setIsLogin,
    // email,
    // setEmail,
    // setStepModal,
}) => {
    const { isMobile } = useBreakpoints()
    // const [errorEmail, setErrorEmail] = React.useState('')

    // const onLogin = async () => {
    //     const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    //     if (!emailPattern.test(email)) {
    //         setErrorEmail('Please enter a valid email address')
    //         return
    //     }
    //
    //     await sendOtpEmail(email)
    //     setStepModal(AuthEvents.Verification)
    // }

    const onGoogle = useGoogleLogin({
        onSuccess: async (codeResponse) => {
            try {
                const error = await handleGoogleResponse(
                    codeResponse.code,
                    true,
                )
                if (error) {
                    // setErrorEmail(error)
                    console.log(error)
                } else {
                    onCloseModal()
                }
            } catch (e) {
                console.log('Error during onGoogleEvent execution:', e)
            }
        },

        ux_mode: 'popup',
        flow: 'auth-code',
    })

    return (
        <ModalWrapper mode={theme} onClose={onCloseModal}>
            <h3 className={styles.modalTitle}>Log in to your account</h3>
            {/*<div className={cn(styles.inputBlock, styles.inputBlock_login)}>*/}
            {/*    <p className={styles.inputText}>Your email address</p>*/}
            {/*    <Input*/}
            {/*        placeholder={'name@mail.com'}*/}
            {/*        className={styles.input}*/}
            {/*        value={email}*/}
            {/*        onChange={(e) => setEmail(e.target.value)}*/}
            {/*    />*/}
            {/*    {errorEmail && (*/}
            {/*        <p className={styles.errorEmail}>*/}
            {/*            {upperFirst(errorEmail)}*/}
            {/*        </p>*/}
            {/*    )}*/}
            {/*</div>*/}

            <Flex
                w={'100%'}
                flexDir={'column'}
                gap={isMobile ? 24 : 16}
                className={styles.blockBtn}
            >
                {/*<Button*/}
                {/*    disabled={true}*/}
                {/*    w={'100%'}*/}
                {/*    className={styles.btn}*/}
                {/*    isDisabled={email.length <= 0}*/}
                {/*    onClick={onLogin}*/}
                {/*>*/}
                {/*    Log in*/}
                {/*</Button>*/}
                {/*<p className={cn(styles.text, styles.text_2)}>OR</p>*/}
                <Button
                    disabled={true}
                    w={'100%'}
                    className={cn(styles.btn, styles.btn_email)}
                    onClick={onGoogle}
                >
                    <EmailIcon />
                    <span>Log in with GMAIL</span>
                </Button>
                <Button
                    disabled={true}
                    w={'100%'}
                    className={cn(styles.btn, styles.btn_wallet)}
                    onClick={onWalletEvent}
                >
                    <WalletIcon />
                    <span>Log in with wallet</span>
                </Button>
            </Flex>
            <p className={styles.caption}>
                Don’t have an account?{' '}
                <span onClick={() => setIsLogin(false)}>Sign Up</span>.
            </p>
        </ModalWrapper>
    )
}

export default LoginModal
