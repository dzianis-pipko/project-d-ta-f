import React /*{ useCallback, useState }*/ from 'react'
// import cn from 'classnames'
import { Button, Flex /*Input*/ } from '@chakra-ui/react'
// import { upperFirst } from 'lodash'
import { /*handleEmailRegistration,*/ handleGoogleResponse } from '@/utils/auth'
import { useGoogleLogin } from '@react-oauth/google'

import { ModalWrapper } from '../'
import { AuthEvents } from '@/components/LoginComponent/LoginComponent'
// import CustomCheckbox from '@/components/CustomCheckbox'

import { EmailIcon, WalletIcon } from '@/assets'

import styles from './../../LoginComponent.module.scss'
// import Link from 'next/link'

interface Props {
    email: string
    theme: 'light' | 'dark'
    onCloseModal: () => void

    onWalletEvent: () => void
    setStepModal: React.Dispatch<React.SetStateAction<AuthEvents>>
    setEmail: React.Dispatch<React.SetStateAction<string>>
    setIsLogin: React.Dispatch<React.SetStateAction<boolean>>
}

const SignUpModal: React.FC<Props> = ({
    theme,
    // email,
    setStepModal,
    // setEmail,
    setIsLogin,
    onWalletEvent,
    onCloseModal,
}) => {
    // const [errorEmail, setErrorEmail] = useState('')
    // const [isSubscribePolicy, setIsSubscribePolicy] = useState(false)
    // const [errorCheckbox, setErrorCheckbox] = useState(false)

    // const onEmailChange = useCallback(
    //     (e: React.ChangeEvent<HTMLInputElement>) => {
    //         errorEmail && setErrorEmail('')
    //         setEmail(e.target.value)
    //     },
    //     [errorEmail],
    // )

    const handlerGoogleEvent = useGoogleLogin({
        onSuccess: async (codeResponse) => {
            try {
                const error = await handleGoogleResponse(
                    codeResponse.code,
                    false,
                )
                if (error) {
                    // setErrorEmail(error)
                    console.log(error)
                } else {
                    setStepModal(AuthEvents.Result)
                }
            } catch (e) {
                console.log('Error during onGoogleEvent execution:', e)
            }
        },

        ux_mode: 'popup',
        flow: 'auth-code',
    })

    // const handlerEmailRegister = useCallback(async () => {
    //     setErrorEmail('')
    //     setErrorCheckbox(false)
    //
    //     const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    //     if (!emailPattern.test(email)) {
    //         setErrorEmail('Please enter a valid email address')
    //         return
    //     }
    //
    //     if (!isSubscribePolicy) {
    //         setErrorCheckbox(true)
    //         return
    //     }
    //
    //     try {
    //         const result = await handleEmailRegistration(email)
    //
    //         if (result.success) {
    //             setStepModal(AuthEvents.Verification)
    //         } else {
    //             setErrorEmail(result.error || 'Registration failed')
    //         }
    //     } catch (error) {
    //         setErrorEmail('An unexpected error occurred')
    //     }
    // }, [isSubscribePolicy, email])

    return (
        <ModalWrapper mode={theme} onClose={onCloseModal}>
            <h3 className={styles.modalTitle}>Create your account</h3>
            <div className={styles.block}>
                {/*<p className={styles.inputText}>Your email address</p>*/}
                {/*<Input*/}
                {/*    placeholder={'name@mail.com'}*/}
                {/*    className={styles.input}*/}
                {/*    value={email}*/}
                {/*    onChange={onEmailChange}*/}
                {/*/>*/}
                {/*{errorEmail && (*/}
                {/*    <p className={styles.errorEmail}>*/}
                {/*        {upperFirst(errorEmail)}*/}
                {/*    </p>*/}
                {/*)}*/}
                {/*<div*/}
                {/*    className={cn(*/}
                {/*        styles.checkboxBlock,*/}
                {/*        styles.checkboxBlock_signUp,*/}
                {/*        { [styles.checkboxBlock_error]: errorCheckbox },*/}
                {/*    )}*/}
                {/*>*/}
                {/*<CustomCheckbox*/}
                {/*    isChecked={isSubscribePolicy}*/}
                {/*    onToggle={() =>*/}
                {/*        setIsSubscribePolicy((prev) => {*/}
                {/*            if (!prev) {*/}
                {/*                setErrorCheckbox(false)*/}
                {/*            }*/}

                {/*            return !prev*/}
                {/*        })*/}
                {/*    }*/}
                {/*/>*/}
                {/* <p className={cn(styles.checkboxText)}>
                        I have read and accept the{' '}
                        <Link
                            target={'_blank'}
                            href="/terms_of_service"
                            className={styles.link}
                        >
                            Terms of Use
                        </Link>{' '}
                        and{' '}
                        <Link
                            href="/privacy_policy"
                            target={'_blank'}
                            className={styles.link}
                        >
                            Privacy Policy
                        </Link>
                        .
                    </p>*/}
                {/*</div>*/}
            </div>

            <Flex
                w={'100%'}
                flexDir={'column'}
                gap={16}
                className={styles.blockBtn}
            >
                {/*<Button*/}
                {/*    disabled={true}*/}
                {/*    w={'100%'}*/}
                {/*    className={styles.btn}*/}
                {/*    isDisabled={email.length <= 0}*/}
                {/*    onClick={handlerEmailRegister}*/}
                {/*>*/}
                {/*    Sign Up*/}
                {/*</Button>*/}
                {/*<p className={cn(styles.text, styles.text_2)}>OR</p>*/}
                <Button
                    disabled={true}
                    w={'100%'}
                    className={styles.btn}
                    onClick={() => {
                        /*if (!isSubscribePolicy) {
                            setErrorCheckbox(true)
                            return
                        }*/
                        handlerGoogleEvent()
                    }}
                >
                    <EmailIcon />
                    <span>Sign Up with GMAIL</span>
                </Button>
                <Button
                    disabled={true}
                    w={'100%'}
                    className={styles.btn}
                    onClick={() => {
                        /*if (!isSubscribePolicy) {
                            setErrorCheckbox(true)
                            return
                        }*/

                        onWalletEvent()
                    }}
                >
                    <WalletIcon />
                    <span>Sign Up with wallet</span>
                </Button>
            </Flex>
            <p className={styles.caption}>
                Already have an account?{' '}
                <span onClick={() => setIsLogin(true)}>Log in</span>.
            </p>
        </ModalWrapper>
    )
}

export default SignUpModal
