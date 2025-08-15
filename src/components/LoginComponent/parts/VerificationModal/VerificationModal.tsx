import React, { useEffect, useState } from 'react'
import cn from 'classnames'
import { Button, Flex, Input } from '@chakra-ui/react'

import { AuthSuccess, EmailBigIcon, LoaderRing } from '@/assets'
import { ModalWrapper } from '@/components/LoginComponent/parts'
import CustomCheckbox from '@/components/CustomCheckbox'

import useBreakpoints from '@/utils/hooks/useBreakpoints'
import {
    handleEmailVerification,
    sendOtpEmail,
    updateUserProfile,
} from '@/utils/auth'

import styles from '../../LoginComponent.module.scss'

interface Props {
    theme: 'light' | 'dark'
    email: string
    onCloseModal: () => void
}

const VerificationModal: React.FC<Props> = ({ email, onCloseModal }) => {
    const { isMobile } = useBreakpoints()

    const [textError, setTextError] = useState('')
    const [code, setCode] = useState<string[]>(Array(6).fill(''))
    const [isLoader, setIsLoader] = useState(false)
    const [isSuccess, setIsSuccess] = useState<boolean | null>(true)
    const [isSubscribeNews, setIsSubscribeNews] = useState(false)

    useEffect(() => {
        const fetchOtp = async () => {
            setIsLoader(true)
            setIsSuccess(null)
            setTextError('')

            try {
                const result = await handleEmailVerification(
                    email,
                    code.join(''),
                )

                if (result.success) {
                    setIsSuccess(true)
                    setTextError('')
                }
            } catch (error) {
                const errorMessage =
                    error instanceof Error ? error.message : 'Unknown error.'
                if (errorMessage.toLowerCase().includes('invalid otp')) {
                    setTextError(
                        'Wrong code or number of digits. Please try again.',
                    )
                } else {
                    setTextError(errorMessage)
                }

                setIsSuccess(false)
            } finally {
                setIsLoader(false)
            }
        }

        if (code.every((item) => item)) {
            const timeoutId = setTimeout(fetchOtp, 1000)

            return () => clearTimeout(timeoutId)
        }
    }, [code, email])

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        index: number,
    ) => {
        const { value } = e.target
        const updatedCode = [...code]
        updatedCode[index] = value.toUpperCase()
        setCode(updatedCode)

        if (value && index < updatedCode.length - 1) {
            const nextInput = document.getElementById(`code-input-${index + 1}`)
            if (nextInput) nextInput.focus()
        } else if (!value && index > 0) {
            const prevInput = document.getElementById(`code-input-${index - 1}`)
            if (prevInput) prevInput.focus()
        }
    }

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number,
    ) => {
        if (e.key === 'Backspace' && index > 0 && !code[index]) {
            const prevInput = document.getElementById(`code-input-${index - 1}`)
            if (prevInput) prevInput.focus()
        }
    }

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault()

        const pasteData = e.clipboardData.getData('text').slice(0, code.length)
        const newCode = [...code]

        for (let i = 0; i < pasteData.length; i++) {
            newCode[i] = pasteData[i]
        }

        setCode(newCode)

        const nextInputIndex = pasteData.length
        const nextInput = document.getElementById(
            `code-input-${nextInputIndex}`,
        )
        if (nextInput) (nextInput as HTMLInputElement).focus()
    }

    const renderInputFields = (startIndex: number, endIndex: number) => (
        <Flex
            className={styles.inputGroup}
            justifyContent={'center'}
            gap={isMobile ? 16 : 24}
        >
            {code.slice(startIndex, endIndex).map((digit, index) => (
                <Input
                    key={startIndex + index}
                    id={`code-input-${startIndex + index}`}
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleInputChange(e, startIndex + index)}
                    onKeyDown={(e) => handleKeyDown(e, startIndex + index)}
                    onPaste={handlePaste}
                    className={cn(styles.input, styles.input_verification, {
                        [styles.input_error]: !!textError,
                    })}
                />
            ))}
        </Flex>
    )

    const onResend = async () => {
        setTextError('')
        setCode(Array(6).fill(''))
        setIsLoader(false)
        await sendOtpEmail(email)
    }

    const handleContinue = async () => {
        try {
            await updateUserProfile({ receive_email_news: isSubscribeNews })
        } catch (error) {
            console.log('Error updating user profile', error)
        } finally {
            onCloseModal()
        }
    }

    return (
        <ModalWrapper
            onClose={onCloseModal}
            className={styles.wrapper_verification}
        >
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    display: 'flex',
                    gap: 10,
                }}
            >
                <p
                    style={{
                        width: 150,
                        height: 20,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        cursor: 'pointer',
                        border: '1px solid #ccc',
                    }}
                    onClick={() => {
                        setIsLoader(true)
                        setIsSuccess(null)
                    }}
                >
                    Loader
                </p>
                <p
                    style={{
                        width: 150,
                        height: 20,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        cursor: 'pointer',
                        border: '1px solid #ccc',
                    }}
                    onClick={() => {
                        setIsLoader(false)
                        setIsSuccess(true)
                    }}
                >
                    Succses
                </p>
                <p
                    style={{
                        width: 150,
                        height: 20,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        cursor: 'pointer',
                        border: '1px solid #ccc',
                    }}
                    onClick={() => {
                        setIsLoader(false)
                        setIsSuccess(false)
                        setTextError('Test error')
                    }}
                >
                    Error
                </p>
            </div>
            {isSuccess ? (
                <h3 className={cn(styles.modalTitle, styles.modalTitle_result)}>
                    Welcome to TAEX
                </h3>
            ) : (
                <div className={styles.iconEmailBig}>
                    <EmailBigIcon />
                </div>
            )}

            <Flex
                className={styles.wrapperVerification}
                flexDir={'column'}
                justifyContent={'center'}
                gap={isSuccess ? 32 : 48}
            >
                <div
                    className={cn(styles.block, styles.block_verification)}
                    style={{
                        paddingTop: isSuccess && isMobile ? 104 : undefined,
                    }}
                >
                    {!isSuccess && (
                        <p className={styles.text}>
                            Please enter the code sent to
                        </p>
                    )}
                    <p className={cn(styles.text, styles.text_bold)}>
                        {email || 'EMAIL'}
                    </p>
                </div>
                <Flex
                    className={styles.wrapperVerification}
                    flexDir={'column'}
                    justifyContent={isMobile ? 'flex-start' : 'center'}
                    gap={isSuccess ? 32 : 48}
                >
                    {!isLoader && !isSuccess ? (
                        <>
                            <Flex
                                w={'100%'}
                                flexDir={'column'}
                                gap={16}
                                alignItems={'center'}
                                justifyContent={'center'}
                            >
                                <Flex
                                    className={styles.verificationBlock}
                                    w={'100%'}
                                    justifyContent={'center'}
                                    gap={isMobile ? 32 : 36}
                                >
                                    {renderInputFields(0, 3)}
                                    {renderInputFields(3, 6)}
                                </Flex>
                                {textError && (
                                    <p className={styles.errorCode}>
                                        {textError}
                                    </p>
                                )}
                            </Flex>
                            <p className={styles.resentText} onClick={onResend}>
                                Resend code
                            </p>
                        </>
                    ) : (
                        <div className={styles.loaderWrapper}>
                            <div
                                className={cn(styles.loader, {
                                    [styles.loader_opacity]: isSuccess,
                                })}
                            >
                                <LoaderRing />
                            </div>
                            <div
                                className={cn(styles.authSuccess, {
                                    [styles.authSuccess_visibly]: isSuccess,
                                })}
                            >
                                <AuthSuccess />
                            </div>
                        </div>
                    )}
                </Flex>
            </Flex>
            {isSuccess ? (
                <>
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
                </>
            ) : (
                <p className={styles.caption}>
                    Didn&#39;t receive the code? <br />
                    Please check your email address or refer to{' '}
                    <span>Help Centre</span>.
                </p>
            )}
        </ModalWrapper>
    )
}

export default VerificationModal
