import axios, { isAxiosError } from 'axios'
import { removeTokenValue, setTokenValue } from '@/utils/LocalStorage'
import { appStore } from '@/stores/AppStore'

import { CurrentUserResponse } from '@/types/api'
import { isObject, isString } from 'lodash'

interface ApiResponse<T> {
    data: T
}

export const handleWalletRegistration = async (
    address: `0x${string}` | undefined,
) => {
    try {
        await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/auth/wallet/register`,
            {
                wallet: address,
            },
        )
    } catch (error) {
        if (isAxiosError(error)) {
            console.error(
                'Server responded with:',
                error.response?.data || error.message,
            )
        } else {
            console.error('Unexpected error in onRegisterWallet:', error)
        }
    }
}

export const handleGoogleResponse = async (
    code: string,
    isLogin: boolean,
): Promise<string | void> => {
    try {
        const url = isLogin
            ? '/api/auth/google/login'
            : '/api/auth/google/register'

        const response: ApiResponse<{ token: string }> = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}${url}`,
            {
                code,
            },
        )
        await handleToken(response.data.token)
    } catch (error) {
        if (isAxiosError(error)) {
            const errorMessage = error.response?.data?.error || error.message
            console.error('Server responded with:', errorMessage)

            return errorMessage
        } else {
            console.error('Unexpected error in onGoogleEvent:', error)
            return 'Unexpected error'
        }
    }
}

type RegisterEmailData = {
    otp: string
    result: string
}

export const handleEmailRegistration = async (
    email: string,
): Promise<{
    success: boolean
    data?: RegisterEmailData
    error?: string
}> => {
    try {
        const response = await axios.post<RegisterEmailData>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/auth/email/register`,
            { email },
        )

        return response.data.result === 'success'
            ? { success: true, data: response.data }
            : { success: false, error: 'Registration failed' }
    } catch (error) {
        if (isAxiosError(error)) {
            const errorMessage = error.response?.data?.error || error.message
            console.error('Error registering email:', errorMessage)
            return { success: false, error: errorMessage }
        } else {
            console.error('Unexpected error in registerByEmail:', error)
            return { success: false, error: 'Unexpected error occurred' }
        }
    }
}

export const sendOtpEmail = async (email: string) => {
    try {
        const result = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/auth/email/send-otp`,
            {
                email,
            },
        )
        console.log(result.data)
    } catch (error) {
        if (isAxiosError(error)) {
            console.error(
                'Server responded with:',
                error.response?.data || error.message,
            )
        } else {
            console.error('Unexpected error in onSendOtp:', error)
        }
    }
}

export const sendOtpEmailConnect = async (email: string) => {
    try {
        const result = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/user/profile/connect/email/send-otp`,
            {
                email,
            },
            {
                headers: { Authorization: `Bearer ${appStore.token}` },
            },
        )
        console.log(result.data)
    } catch (error) {
        if (isAxiosError(error)) {
            console.error(
                'Server responded with:',
                error.response?.data || error.message,
            )
        } else {
            console.error('Unexpected error in onSendOtp:', error)
        }
    }
}

export const handleEmailVerification = async (
    email: string,
    otp: string,
): Promise<{ success: boolean }> => {
    const { currentUser } = appStore
    try {
        if (currentUser?.wallet) {
            await handleEmailConnection(email, otp)
        } else {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/auth/email/verify`,
                {
                    email,
                    otp,
                },
            )

            await handleToken(result.data.token)
        }
        return { success: true }
    } catch (error) {
        let errorMessage = 'An unexpected error occurred.'
        if (isAxiosError(error)) {
            errorMessage =
                isString(error.response?.data) ||
                error.response?.data?.error ||
                error.message ||
                errorMessage
        } else if (error instanceof Error) {
            errorMessage = error.message
        } else if (isObject(error) && 'error' in error) {
            errorMessage = error.error as string
        } else {
            console.error('Unknown error type in userConnectEmail:', error)
        }

        throw new Error(errorMessage)
    }
}

export const handleNonceToken = async (
    signature: string,
    message: string,
): Promise<CurrentUserResponse | null> => {
    try {
        const response: ApiResponse<{ token: string }> = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/auth/wallet/nonce`,
            {
                signature,
                message,
            },
        )
        return await handleToken(response.data.token)
    } catch (error) {
        if (isAxiosError(error)) {
            const errorMessage = error.response?.data?.error || error.message
            console.error('Server responded with:', errorMessage)
            throw new Error(errorMessage)
        } else {
            const unexpectedError = 'Unexpected error occurred'
            console.error('Unexpected error in onNonceMessageSigned:', error)
            throw new Error(unexpectedError)
        }
    }
}

export const handleToken = async (
    token: string,
): Promise<CurrentUserResponse | null> => {
    try {
        appStore.setToken(token)
        return await loadCurrentUser(token)
    } catch (error) {
        console.error('Error in onToken:', error)
        throw error
    }
}

export const loadCurrentUser = async (
    token: string,
): Promise<CurrentUserResponse | null> => {
    if (!token) return null
    try {
        const response = await axios.get<CurrentUserResponse>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/user/profile`,
            {
                headers: { Authorization: `Bearer ${token}` },
            },
        )
        appStore.setCurrentUser(response.data)
        appStore.setAuthorized(true)
        setTokenValue(token)
        localStorage.setItem('token', token)
        return response.data
    } catch (error) {
        if (isAxiosError(error)) {
            console.error(
                'Error loading current user:',
                error.response?.data || error.message,
            )
            throw error.response?.data || error.message
        } else {
            console.error('Unexpected error in loadCurrentUser:', error)
            throw error
        }
    } finally {
        if (!appStore.authorized) {
            removeTokenValue()
            appStore.setToken('')
        }
    }
}

export const handleEmailConnection = async (
    email: string,
    otp: string,
): Promise<any> => {
    try {
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/user/profile/connect/email`,
            { email, otp },
            { headers: { Authorization: `Bearer ${appStore.token}` } },
        )
        console.log('userConnectEmail', response.data.token)
        await handleToken(response.data.token)

        return response.data
    } catch (error) {
        if (isAxiosError(error)) {
            if (error.response) {
                const data = error.response.data
                console.log('Already have email:', data)
                throw data
            } else {
                console.error('Error connecting email:', error.message)
                throw new Error(error.message)
            }
        } else {
            console.error('Unexpected error in userConnectEmail:', error)
            throw error
        }
    }
}

export const handleGmailConnection = async (code: string): Promise<void> => {
    try {
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/user/profile/connect/gmail`,
            { code },
            { headers: { Authorization: `Bearer ${appStore.token}` } },
        )
        await handleToken(response.data.token)
    } catch (error) {
        if (isAxiosError(error)) {
            const responseData = error.response?.data as { error: string }
            const errorMessage = responseData?.error || error.message
            console.error('Error connecting Gmail:', errorMessage)

            throw { error: errorMessage }
        } else {
            console.error('Unexpected error in userConnectGmail:', error)

            throw { error: (error as Error).message || 'Unexpected error' }
        }
    }
}

export const logOut = async (): Promise<void> => {
    try {
        localStorage.removeItem('token')
        appStore.setCurrentUser(undefined)
        appStore.setToken(undefined)
        appStore.setAuthorized(false)
    } catch (error) {
        console.error('Error during logout:', error)
    }
}

export const updateUserProfile = async (
    userParams: Partial<CurrentUserResponse>,
) => {
    const token = appStore.token
    try {
        const response = await axios.post<CurrentUserResponse>(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/user/profile`,
            { ...userParams },
            {
                headers: { Authorization: `Bearer ${token}` },
            },
        )

        return response.data
    } catch (error) {
        if (isAxiosError(error)) {
            console.error(
                'Error updating user profile:',
                error.response?.data || error.message,
            )
            throw new Error(
                error.response?.data?.message ||
                    'An error occurred while updating the profile.',
            )
        } else {
            console.error('Unexpected error in updateUserProfile:', error)
            throw new Error('An unexpected error occurred. Please try again.')
        }
    }
}
