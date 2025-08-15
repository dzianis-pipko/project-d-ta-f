import React from 'react'
// import cn from 'classnames'

import { AuthEvents } from '@/components/LoginComponent/LoginComponent'
import { Button, Flex /*Input*/ } from '@chakra-ui/react'
import { ModalWrapper } from '@/components/LoginComponent/parts'

import { /*sendOtpEmailConnect,*/ handleGmailConnection } from '@/utils/auth'
import { useGoogleLogin } from '@react-oauth/google'

import { EmailIcon } from '@/assets'

import styles from '../../LoginComponent.module.scss'

interface Props {
    email: string
    theme: 'light' | 'dark'

    onCloseModal: () => void
    setStepModal: React.Dispatch<React.SetStateAction<AuthEvents>>
    setEmail: React.Dispatch<React.SetStateAction<string>>
}

const FinaliseAccountModal: React.FC<Props> = ({
    theme,
    // email,
    onCloseModal,
    setStepModal,
    // setEmail,
}) => {
    // const [errorEmail, setErrorEmail] = React.useState('')

    // const handlerLoginEvent = async () => {
    //     const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    //     if (!emailPattern.test(email)) {
    //         setErrorEmail('Please enter a valid email address')
    //         return
    //     }
    //
    //     await sendOtpEmailConnect(email)
    //     setStepModal(AuthEvents.Verification)
    // }

    const handleGoogleLogin = useGoogleLogin({
        onSuccess: async (codeResponse) => {
            try {
                await handleGmailConnection(codeResponse.code)
                setStepModal(AuthEvents.Result)
            } catch (e) {
                const errorMessage =
                    typeof e === 'object' && e !== null && 'error' in e
                        ? (e as { error: string }).error
                        : 'Unknown error occurred'

                // setErrorEmail(errorMessage)
                console.log(
                    'Error during onGoogleEvent execution:',
                    errorMessage === 'Unknown error occurred'
                        ? e
                        : errorMessage,
                )
            }
        },

        ux_mode: 'popup',
        flow: 'auth-code',
    })

    return (
        <ModalWrapper mode={theme} onClose={onCloseModal}>
            <h3 className={styles.modalTitle}>Finalise your account</h3>
            {/*<div className={cn(styles.inputBlock, styles.inputBlock_login)}>*/}
            {/*    <p className={styles.inputText}>Your email address</p>*/}
            {/*    <Input*/}
            {/*        placeholder={'name@mail.com'}*/}
            {/*        className={styles.input}*/}
            {/*        value={email}*/}
            {/*        onChange={(e) => setEmail(e.target.value)}*/}
            {/*    />*/}
            {/*    {errorEmail && (*/}
            {/*        <p className={styles.errorEmail}>{errorEmail}</p>*/}
            {/*    )}*/}
            {/*</div>*/}
            <Flex
                w={'100%'}
                flexDir={'column'}
                gap={16}
                className={styles.blockBtn}
            >
                {/*<Button*/}
                {/*    disabled={true}*/}
                {/*    w={'100%'}*/}
                {/*    mb={8}*/}
                {/*    className={styles.btn}*/}
                {/*    isDisabled={email.length <= 0}*/}
                {/*    onClick={handlerLoginEvent}*/}
                {/*>*/}
                {/*    FINISH SIGN UP*/}
                {/*</Button>*/}
                {/*<p className={cn(styles.text, styles.text_2)}>OR</p>*/}
                <Button
                    disabled={true}
                    w={'100%'}
                    className={styles.btn}
                    onClick={handleGoogleLogin}
                >
                    <EmailIcon />
                    <span>Finish sign up with gmail</span>
                </Button>
            </Flex>
        </ModalWrapper>
    )
}

export default FinaliseAccountModal
