'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
    configureChains,
    createConfig,
    useAccount,
    useDisconnect,
    useSignMessage,
    WagmiConfig,
} from 'wagmi'
import { goerli, mainnet } from 'wagmi/chains'
import { UniversalWalletConnector } from '@magiclabs/wagmi-connector'
import LoginComponent from '@/components/LoginComponent/LoginComponent'
import { publicProvider } from 'wagmi/providers/public'
import { EthereumClient, w3mConnectors } from '@web3modal/ethereum'
import { infuraProvider } from 'wagmi/providers/infura'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { deleteCookie, getCookie } from 'cookies-next'
import axios from 'axios'
import {
    handleNonceToken,
    handleToken,
    handleWalletRegistration,
    logOut,
} from '@/utils/auth'
import { useWeb3Modal, Web3Modal } from '@web3modal/react'
import { useRouter } from 'next/router'
import { appStore } from '@/stores/AppStore'
import { SiweMessage } from 'siwe'

import Emitter from '@/utils/eventemitter'

const projectId = '0589154c204884a6b2a4bfb1c5fbdb42'

const WagmiWrapper = ({
    children,
    networkID,
    infuraID,
}: {
    children: React.ReactNode
    networkID: number
    infuraID: string
}) => {
    const config = useRef<any>()
    const client = useRef<EthereumClient>()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem('token')

        if (token) {
            handleToken(token)
        } else {
            logOut()
        }
    }, [])

    useEffect(() => {
        const { chains, publicClient, webSocketPublicClient } = configureChains(
            [mainnet, goerli].filter((chain) => chain.id === networkID),
            [infuraProvider({ apiKey: infuraID }), publicProvider()],
        )

        const wagmiConfig = createConfig({
            autoConnect: true,

            connectors: [
                new UniversalWalletConnector({
                    chains,
                    options: {
                        apiKey: process.env
                            .NEXT_PUBLIC_REACT_APP_MAGIC_API_KEY as string,
                        networks: [networkID === 5 ? 'goerli' : 'mainnet'],
                    },
                }),
                ...w3mConnectors({ projectId, chains }),
            ],
            publicClient,
            webSocketPublicClient,
        })

        client.current = new EthereumClient(wagmiConfig, chains)
        config.current = wagmiConfig
        setMounted(true)
    }, [infuraID, networkID])

    useEffect(() => {
        const checkAutoLogin = async () => {
            const refreshToken = getCookie('refreshToken')
            if (refreshToken) {
                try {
                    const result = await axios.post(
                        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/user/refresh-token`,
                        { refreshToken },
                    )
                    const { accessToken } = result.data

                    localStorage.setItem('accessToken', accessToken)
                } catch (error) {
                    console.error('Auto-login failed', error)

                    deleteCookie('refreshToken')
                    localStorage.removeItem('accessToken')
                }
            }
        }

        checkAutoLogin()
    }, [])

    if (!mounted) return null

    return (
        <GoogleOAuthProvider
            clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ''}
            //!TODO Сделать запрос на ключ
            onScriptLoadSuccess={() =>
                console.log('Google provider load success')
            }
        >
            <WagmiConfig config={config.current}>
                {children}
                <WalletAuthWrapper
                    projectId={projectId}
                    ethereumClient={client.current}
                    chainId={networkID}
                />
            </WagmiConfig>
        </GoogleOAuthProvider>
    )
}

const WalletAuthWrapper: React.FC<{
    projectId: string
    ethereumClient?: EthereumClient | undefined
    chainId: number
}> = ({ projectId, ethereumClient, chainId }) => {
    const route = useRouter()
    const { open, close } = useWeb3Modal()
    const { isDisconnected } = useAccount()
    const { disconnect } = useDisconnect()
    const [isAuth, setIsAuth] = useState(false)
    const [isOpenModal, setIsOpenModal] = useState(false)
    const wasAuthorized = useRef(false)
    const message = useRef<string | null>(null)

    const onWalletModal = useCallback((open: boolean) => {
        setIsOpenModal(open)
    }, [])

    const handelSetIsAuth = useCallback((value: boolean) => {
        setIsAuth(value)
    }, [])

    useEffect(() => {
        if (isDisconnected) {
            logOut()
        }
    }, [isDisconnected])

    useEffect(() => {
        if (!appStore.authorized) {
            disconnect()
        }
    }, [])

    useEffect(() => {
        console.log('isOpenModal', isOpenModal)
        if (isOpenModal) {
            ;(async () => await open())()
        } else {
            close()
        }
    }, [isOpenModal])

    useEffect(() => {
        Emitter.on('login-type-event', handelSetIsAuth)
        return () => {
            Emitter.off('login-type-event', handelSetIsAuth)
        }
    }, [setIsAuth])

    useEffect(() => {
        Emitter.on('open-modal-wallet', onWalletModal)
        return () => {
            Emitter.off('open-modal-wallet', onWalletModal)
        }
    }, [onWalletModal])

    useAccount({
        async onConnect({ address }) {
            if (address && !appStore.authorized) {
                wasAuthorized.current = true
                await register(address)
            }
        },

        async onDisconnect() {
            close()
            await logOut()
            Emitter.emit('login', { isAuth, theme: 'light', step: 'close' })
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
                    Emitter.emit('login', {
                        isAuth,
                        theme: 'light',
                        step: 'close',
                    })
                } else {
                    Emitter.emit('login', {
                        isAuth,
                        theme: 'light',
                        step: isAuth ? 'close' : 'finalise_account',
                    })
                    isAuth && close()
                }
            } catch (error) {
                console.error('Error in onNonceMessageSigned:', error)
                Emitter.emit('login', {
                    isAuth,
                    theme: 'light',
                    step: 'rejected',
                })
            }
        },
        onError: async () => {
            await logOut()
            disconnect()
            Emitter.emit('login', { isAuth, theme: 'light', step: 'rejected' })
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

    return (
        <>
            <Web3Modal projectId={projectId} ethereumClient={ethereumClient} />
            <LoginComponent
                chainId={chainId}
                projectId={projectId}
                ethereumClient={ethereumClient}
            />
        </>
    )
}

export { WagmiWrapper }
