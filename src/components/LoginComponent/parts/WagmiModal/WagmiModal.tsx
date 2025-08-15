import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/router'
import { SiweMessage } from 'siwe'
import { useAccount, useDisconnect, useSignMessage } from 'wagmi'
import { EthereumClient } from '@web3modal/ethereum'
import { useWeb3Modal } from '@web3modal/react'

import { ModalOverlay } from '@chakra-ui/react'
import { AuthEvents } from '../../LoginComponent'

import {
    logOut,
    handleNonceToken,
    handleWalletRegistration,
} from '@/utils/auth'

import { appStore } from '@/stores/AppStore'

import styles from '../../LoginComponent.module.scss'

interface WagmiModalProps {
    stepModal: AuthEvents
    chainId: number
    projectId: string
    ethereumClient?: EthereumClient | undefined
    closeModal: () => void
    isLogin: boolean
    setStepModal: React.Dispatch<React.SetStateAction<AuthEvents>>
}

const WagmiModal: React.FC<WagmiModalProps> = ({
    isLogin,
    closeModal,
    setStepModal,
    chainId,
    stepModal,
}) => {
    const route = useRouter()

    const { isOpen } = useWeb3Modal()
    const [isInitModal, setIsInitModal] = useState(false)
    const wasAuthorized = useRef(false)
    const { disconnect } = useDisconnect()
    const message = useRef<string | null>(null)

    useAccount({
        async onConnect({ address }) {
            if (address && !appStore.authorized) {
                wasAuthorized.current = true
                await register(address)
            }
        },

        async onDisconnect() {
            await logOut()
            closeModal()
            await route.push('/')
        },
    })

    const { signMessage } = useSignMessage({
        onSuccess: async (signature) => {
            try {
                const user = await handleNonceToken(
                    signature,
                    message.current as string,
                )

                if (user?.email) {
                    closeModal()
                } else {
                    !isLogin
                        ? setStepModal(AuthEvents.FinaliseAccount)
                        : closeModal()
                }
            } catch (error) {
                console.error('Error in onNonceMessageSigned:', error)
                setStepModal(AuthEvents.RejectedLogin)
            }
        },
        onError: async () => {
            await logOut()
            disconnect()
            setStepModal(AuthEvents.RejectedLogin)
        },
    })

    const register = async (address?: `0x${string}` | undefined) => {
        await handleWalletRegistration(address)

        const nonceResponse = await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/auth/wallet/nonce`,
        )

        const siweMessage = new SiweMessage({
            domain: window.location.host,
            address: address,
            statement: 'Sign in with Ethereum to the app.',
            uri: window.location.origin,
            version: '1',
            chainId,
            nonce: nonceResponse.data,
        })
        message.current = siweMessage.prepareMessage()

        try {
            signMessage({ message: message.current })
        } catch (e) {
            console.log(e)
            message.current = null
        }
    }

    useEffect(() => {
        if (isOpen) {
            setIsInitModal(true)
        } else {
            setIsInitModal(false)
        }
    }, [isOpen])

    useEffect(() => {
        if (!isOpen && !wasAuthorized.current && isInitModal) {
            closeModal()
        }
    }, [isOpen, wasAuthorized, isInitModal])

    return (
        <>
            {stepModal === AuthEvents.Wallet && (
                <ModalOverlay
                    className={styles.modalWrapper}
                    // onClick={closeModal}
                />
            )}
        </>
    )
}

export default WagmiModal
