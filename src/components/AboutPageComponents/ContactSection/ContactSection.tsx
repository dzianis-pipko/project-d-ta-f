import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './ContactSection.module.scss'
import React, { useState } from 'react'
import { Flex } from '@chakra-ui/react'
import { useForm } from 'react-hook-form'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import axios from 'axios'

type FormValues = {
    name: string
    email: string
    message: string
}

export const ContactSection: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormValues>()

    const { isMobile } = useBreakpoints()

    const onSubmit = async (data: FormValues) => {
        const sendData = {
            Name: data.name,
            ['E-mail']: data.email,
            Message: data.message,
        }
        try {
            const response = await axios.post(
                // 'http://localhost:3001/api/about/contact', // запрос через proxy-server
                'https://taex.opserver.store/api/about/contact',
                sendData,
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                },
            )

            if (response.status === 200) {
                setIsSubmitted(true)
                setError(null)
                reset()
                setTimeout(() => {
                    setIsSubmitted(false)
                }, 3000)
            } else {
                console.error('Failed to send data')
                setError('Failed to send data')
                setTimeout(() => {
                    setError(null)
                }, 3000)
            }
        } catch (error) {
            console.error('Error sending data:', error)
            setError('Error sending data')
            setTimeout(() => {
                setError(null)
            }, 3000)
        }
    }

    return (
        <div className={styles.container}>
            <ContentContainer>
                <div className={styles.content}>
                    <div className={styles.content__left}>
                        <Flex flexDirection={'column'} gap={32}>
                            <h3>Contact </h3>
                            <Flex
                                flexDirection={'column'}
                                gap={isMobile ? 32 : 16}
                            >
                                <p className={styles.contentTitle}>
                                    For general, client, or press inquiries
                                    please reach out to:
                                </p>
                                <Flex flexDirection={'column'} gap={8}>
                                    <Flex alignItems={'center'} gap={8}>
                                        <span>GENERAL: </span>
                                        <a href="mailto:info@taex.com">
                                            info@taex.com
                                        </a>
                                    </Flex>
                                    <Flex alignItems={'center'} gap={8}>
                                        <span>CLIENT RELATIONS: </span>
                                        <a href="mailto:stefanie@taex.com">
                                            stefanie@taex.com
                                        </a>
                                    </Flex>
                                    <Flex alignItems={'center'} gap={8}>
                                        <span>PRESS: </span>
                                        <a href="mailto:pr@taex.com">
                                            pr@taex.com
                                        </a>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex flexDirection={'column'} gap={8}>
                                <span>ADDRESS: </span>
                                <p className={styles.textfooter}>
                                    37-41 Boulevard Dubouchage, Nice, France
                                </p>
                            </Flex>
                        </Flex>
                    </div>

                    <form
                        className={styles.content__rightForm}
                        onSubmit={handleSubmit(onSubmit)}
                        noValidate
                    >
                        <Flex flexDirection={'column'} gap={12}>
                            <Flex flexDirection={'column'} gap={4}>
                                <label htmlFor="name">Your name</label>
                                <input
                                    id={'name'}
                                    type={'text'}
                                    placeholder={'Type your name here'}
                                    {...register('name', {
                                        required: 'Name is required',
                                    })}
                                    className={
                                        errors.name ? styles.errorInput : ''
                                    }
                                    required
                                />
                                {errors.name && (
                                    <span className={styles.errorMessage}>
                                        {errors.name.message}
                                    </span>
                                )}
                            </Flex>
                            <Flex flexDirection={'column'} gap={4}>
                                <label htmlFor="email">Your email</label>
                                <input
                                    id={'email'}
                                    type={'email'}
                                    placeholder={'Type your email here'}
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                                            message: 'Invalid email address',
                                        },
                                    })}
                                    className={
                                        errors.email ? styles.errorInput : ''
                                    }
                                    required
                                />
                                {errors.email && (
                                    <span className={styles.errorMessage}>
                                        {errors.email.message}
                                    </span>
                                )}
                            </Flex>
                            <Flex flexDirection={'column'} gap={4}>
                                <label htmlFor="message">Your message</label>
                                <textarea
                                    id={'message'}
                                    placeholder={'Type your message here'}
                                    {...register('message', {
                                        required: 'Message is required',
                                        maxLength: {
                                            value: 1000,
                                            message:
                                                'Message cannot exceed 1000 characters',
                                        },
                                    })}
                                    className={
                                        errors.message ? styles.errorInput : ''
                                    }
                                    required
                                />
                                {errors.message && (
                                    <span className={styles.errorMessage}>
                                        {errors.message.message}
                                    </span>
                                )}
                            </Flex>
                        </Flex>

                        <Flex alignItems={'flex-start'}>
                            <button
                                className={styles.sendButton}
                                type={'submit'}
                            >
                                {'SEND'}
                            </button>
                        </Flex>
                    </form>
                    {isSubmitted && (
                        <div className={styles.notification}>
                            Your message has been sent!
                        </div>
                    )}
                    {error && (
                        <div className={styles.errorNotification}>{error}</div>
                    )}
                </div>
            </ContentContainer>
        </div>
    )
}
