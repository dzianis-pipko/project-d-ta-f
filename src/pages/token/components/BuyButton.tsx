import { Token } from '@/api/drops'
import { useTranslation } from 'react-i18next'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import axios from 'axios'
import { appStore } from '@/stores/AppStore'
import { downloadFile } from '@/utils/downloadAsFile'
import styles from './Token.module.scss'
import { Box, Flex, Stack } from '@chakra-ui/react'
import { CloseIcon } from '@/assets'
import { ClipLoader } from 'react-spinners'
import { observer } from 'mobx-react'
import Emitter from '@/utils/eventemitter'
import {
    useAccount,
    useBalance,
    useContractWrite,
    usePrepareContractWrite,
    useWaitForTransaction,
} from 'wagmi'

import {
    formatPriceForDisplay,
    getOptionPriceInEth,
} from '@/utils/formatPriceForDisplay'
import { IPurchaseOption } from '@/pages/token/components/TokenPageComponent'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'

interface IProps {
    // rentToken: RentToken
    // drop: Drop
    selectedOptionItem: IPurchaseOption
    loadToken: () => void
    token: Token
    isOwnedByCurrentUser: boolean
    // canRent: boolean
    soldOut: boolean
}

const ADDRESS_TOKEN_OPENSEA = '0x3a2849ea05a4695fdc778dbe286a3e1703b51ef7'

const BuyButton = ({
    // rentToken,
    // drop,
    selectedOptionItem,
    loadToken,
    token,
    isOwnedByCurrentUser,
    // canRent,
    soldOut,
}: IProps) => {
    const { t } = useTranslation()
    const [manualLoading, setManualLoading] = useState(false)
    const [tokenPurchaseConfig, setTokenPurchaseConfig] = useState<any>()
    const [showNotEnoughBalanceModal, showShowNotEnoughBalanceModal] =
        useState(false)
    const [showLoginConfirmPurchaseModal, setShowLoginConfirmPurchaseModal] =
        useState(false)
    const interval = useRef<NodeJS.Timer>()
    const { address, isConnected } = useAccount()
    const { data: balance } = useBalance({
        address,
    })
    const [showTransak, setShowTransak] = useState(false)

    const tokenHasOpenSea = token.address === ADDRESS_TOKEN_OPENSEA
    const listOpenSeaLink = [
        'https://opensea.io/assets/ethereum/0x3a2849ea05a4695fdc778dbe286a3e1703b51ef7/1',
        'https://opensea.io/assets/ethereum/0x3a2849ea05a4695fdc778dbe286a3e1703b51ef7/2',
    ]

    useEffect(() => {
        setTokenPurchaseConfig(undefined)

        return () => {
            if (interval.current) {
                clearInterval(interval.current)
            }
        }
    }, [selectedOptionItem])

    const resetTokenConfigAndStopLoading = () => {
        setTokenPurchaseConfig(undefined)
        if (interval.current) {
            clearInterval(interval.current)
        }
        setManualLoading(false)
    }

    const onWriteError = () => {
        resetTokenConfigAndStopLoading()
    }

    const onPrepareError = () => {
        resetTokenConfigAndStopLoading()
    }

    const onTransactionError = () => {
        resetTokenConfigAndStopLoading()
    }

    const checkOwners = useCallback(async () => {
        if (tokenHasOpenSea) return

        const { data: t } = await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/token/${token.id}`,
        )

        let isOwner: boolean = false

        if (t.data.type === 'ERC-721') {
            isOwner =
                appStore.currentUser?.wallet?.toLowerCase() ===
                t?.owner?.toLowerCase()
        }
        if (t.data.type === 'ERC-1155') {
            isOwner = t?.owners?.includes(
                appStore.currentUser?.wallet?.toLowerCase(),
            )
        }
        if (t.data.type === 'OLD') {
            isOwner = t?.owners?.includes(
                appStore.currentUser?.wallet?.toLowerCase(),
            )
        }

        if (isOwner) {
            void loadToken()
            resetTokenConfigAndStopLoading()
        }
    }, [loadToken, token.id])

    const onTransactionSuccess = () => {
        if (tokenHasOpenSea) return
        setTokenPurchaseConfig(undefined)
        if (interval.current) {
            clearInterval(interval.current)
        }

        setManualLoading(true)
        void checkOwners()
        interval.current = setInterval(() => {
            void checkOwners()
        }, 5000)
    }

    const {
        config,
        // isError: isPrepareError,
        isLoading: isPrepareLoading,
        // error,
    } = usePrepareContractWrite({
        ...tokenPurchaseConfig,
        onError: onPrepareError,
    })

    const {
        data,
        // isError: _isWriteError,
        write,
        isLoading: isWriteLoading,
        // error: _writeError,
    } = useContractWrite({
        ...config,
        onError: onWriteError,
    })

    const {
        isLoading: isTransactionLoading /* isError: _isTransactionError */,
    } = useWaitForTransaction({
        hash: data?.hash,
        onError: onTransactionError,
        onSuccess: onTransactionSuccess,
    })

    const loading = useMemo(
        () =>
            isPrepareLoading ||
            isWriteLoading ||
            isTransactionLoading ||
            manualLoading,
        [isPrepareLoading, isWriteLoading, isTransactionLoading, manualLoading],
    )

    const preparedToWrite = useRef(false)

    useEffect(() => {
        if (tokenHasOpenSea) return

        if (write && preparedToWrite.current) {
            preparedToWrite.current = false
            write()
        } else {
            setManualLoading(false)
        }
    }, [tokenPurchaseConfig, write])

    const getOptionValueInWei = useCallback((option: IPurchaseOption) => {
        if (tokenHasOpenSea) return
        if (option.type === 'rent' && option.durationDays) {
            return (
                Number(option.durationDays) * 86400 * Number(option.price) + ''
            )
        }

        if (option.type === 'buy') {
            return option.price
        }
    }, [])

    const isConnectedAndNotEnoughBalance = useMemo(
        () =>
            isConnected &&
            // formatWeiToEther(getOptionValueInWei(selectedOptionItem)) >
            //   Number(balance?.formatted),
            false,
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [
            isConnected,
            getOptionValueInWei,
            selectedOptionItem,
            balance?.formatted,
        ],
    )

    const transacQueryOptions = useMemo(() => {
        if (typeof window === 'undefined') return ''
        if (tokenHasOpenSea) return ''
        const opts = {
            apiKey: process.env.NEXT_PUBLIC_TRANSAC_KEY || '',
            environment: process.env.NEXT_PUBLIC_TRANSAC_ENV || '',
            cryptoCurrencyCode: 'ETH',
            network: 'ethereum',
            walletAddress: (address as string) || '',
            defaultCryptoAmount: String(
                getOptionPriceInEth(selectedOptionItem) + 0.1,
            ),
            redirectURL: window.location.href,
            disableWalletAddressForm: 'true',
        }

        return new URLSearchParams(opts).toString()
    }, [address, selectedOptionItem])

    const buyWithCard = useCallback(() => {
        if (
            !address ||
            !process.env.NEXT_PUBLIC_TRANSAC_KEY ||
            !process.env.NEXT_PUBLIC_TRANSAC_ENV
        )
            return
        if (tokenHasOpenSea) return
        setShowTransak(true)
    }, [address])

    useEffect(() => {
        if (isOwnedByCurrentUser && interval.current) {
            clearInterval(interval.current)
            setManualLoading(false)
        }
        // eslint-disable-next-line
    }, [isOwnedByCurrentUser])

    const buyToken = async () => {
        if (soldOut) return

        setManualLoading(true)
        try {
            const response = await axios.get(
                `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/tokens/${token.id}/buy`,
                { headers: { Authorization: `Bearer ${appStore.token}` } },
            )

            // not enough balance
            // if (formatWeiToEther(response.data.price) > Number(balance?.formatted)) {
            //   showShowNotEnoughBalanceModal(true);
            //   setManualLoading(false);
            //   return;
            // }

            if (token.type === 'ERC-721') {
                const MintableERC721 = await import('@/MintableERC721.json')
                setTokenPurchaseConfig({
                    address: response.data.address,
                    functionName: 'purchase',
                    from: address,
                    args: [
                        response.data.tokenID,
                        response.data.price,
                        response.data.uri,
                        response.data.signature,
                    ],
                    value: response.data.price,
                    ...MintableERC721,
                })

                preparedToWrite.current = true
            }

            if (token.type === 'ERC-1155') {
                const MintableERC1155 = await import('@/MintableERC1155.json')
                setTokenPurchaseConfig({
                    address: response.data.address,
                    functionName: 'purchase',
                    from: address,
                    args: [
                        response.data.tokenID,
                        response.data.price,
                        1,
                        response.data.uri,
                        response.data.signature,
                        '0x',
                    ],
                    value: response.data.price,
                    ...MintableERC1155,
                })
                preparedToWrite.current = true
            }
        } catch (error) {
            console.log(error)
            setManualLoading(false)
        }
    }

    // const rent = async () => {
    //     if (!canRent || !selectedOptionItem.durationDays) return
    //
    //     setManualLoading(true)
    //
    //     const RentableERC1155 = await import('@/RentableERC1155.json')
    //
    //     const now = moment()
    //     const until = moment(now).add(selectedOptionItem.durationDays, 'days')
    //
    //     const value = BigInt(
    //         until.diff(now, 'seconds') * Number(selectedOptionItem.price),
    //     ).toString()
    //
    //     // not enough balance
    //     // if (formatWeiToEther(value) > Number(balance?.formatted)) {
    //     //   showShowNotEnoughBalanceModal(true);
    //     //   setManualLoading(false);
    //     //   return;
    //     // }
    //
    //     setTokenPurchaseConfig({
    //         address: rentToken.token.artist.address721Rent,
    //         functionName: 'rent',
    //         from: address,
    //         args: [rentToken.id, 1, until.unix(), []],
    //         value,
    //         ...RentableERC1155,
    //     })
    //     preparedToWrite.current = true
    //
    //     setManualLoading(false)
    // }

    const download = async () => {
        if (token.originalURL) {
            try {
                setManualLoading(true)
                await downloadFile(token.originalURL, token.name)
            } catch (error) {
                console.error(error)
            } finally {
                setManualLoading(false)
            }
        }
    }

    const onPurchase = async (_ignoreWallet?: boolean) => {
        if (!appStore.authorized) {
            Emitter.emit('login', {
                isAuth: false,
                theme: 'light',
                step: 'start',
            })
            setManualLoading(false)
            return
        }

        if (isConnectedAndNotEnoughBalance) {
            buyWithCard()
            return
        }

        // if (
        //   localStorage.getItem("Web3Auth-cachedAdapter") === "openlogin" &&
        //   !ignoreWallet
        // ) {
        //   setShowLoginConfirmPurchaseModal(true);
        //   return;
        // }

        if (selectedOptionItem.type === 'buy') {
            await buyToken()
            return
        }

        // if (selectedOptionItem.type === 'rent') {
        //     await rent()
        //     return
        // }
    }

    return (
        <>
            {tokenHasOpenSea ? (
                <DefaultButton
                    mode={'black'}
                    className={styles.buyNowButton}
                    onClick={() => {
                        window.open(
                            listOpenSeaLink[token.tokenID - 1],
                            '_blank',
                        )
                    }}
                >
                    {t('pages.token.openSea')}
                </DefaultButton>
            ) : (
                <>
                    <DefaultButton
                        mode={'black'}
                        disabled={loading}
                        className={styles.buyNowButton}
                        onClick={
                            isOwnedByCurrentUser ? download : () => onPurchase()
                        }
                    >
                        {loading ? (
                            <ClipLoader
                                speedMultiplier={0.7}
                                color={/*drop.color || */ '#FFFFFF'}
                                loading={loading}
                                size={16}
                            />
                        ) : isOwnedByCurrentUser ? (
                            t('pages.token.downloadArchive')
                        ) : isConnectedAndNotEnoughBalance ? (
                            t('common.buyForWithCard')
                        ) : (
                            t('common.buyFor', {
                                price: formatPriceForDisplay(
                                    String(
                                        getOptionPriceInEth(selectedOptionItem),
                                    ),
                                    selectedOptionItem?.type === 'rent' ? 4 : 2,
                                ),
                            })
                        )}
                    </DefaultButton>

                    {showNotEnoughBalanceModal && (
                        <div className={styles.modalWrapper}>
                            <div className={styles.modal}>
                                <button
                                    className={styles.closeButton}
                                    aria-label="Close"
                                    type="button"
                                    onClick={() => {
                                        showShowNotEnoughBalanceModal(false)
                                    }}
                                >
                                    <CloseIcon />
                                </button>

                                <div className={styles.modalHeading}>
                                    Insufficient funds
                                </div>
                                <p className={styles.modalText}>
                                    Add funds to your wallet to proceed
                                </p>
                                <Stack>
                                    <button
                                        className={styles.modalButton}
                                        onClick={() => {
                                            buyWithCard()
                                            showShowNotEnoughBalanceModal(false)
                                        }}
                                    >
                                        Add funds
                                    </button>
                                    <button
                                        className={styles.modalButton}
                                        onClick={() => {
                                            showShowNotEnoughBalanceModal(false)
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </Stack>
                            </div>
                        </div>
                    )}

                    {showLoginConfirmPurchaseModal && (
                        <div className={styles.modalWrapper}>
                            <div className={styles.modal}>
                                <button
                                    className={styles.closeButton}
                                    aria-label="Close"
                                    type="button"
                                    onClick={() => {
                                        setShowLoginConfirmPurchaseModal(false)
                                    }}
                                >
                                    <CloseIcon />
                                </button>

                                <div className={styles.modalHeading}>
                                    Confirm purchase?
                                </div>
                                <p className={styles.modalText}>
                                    The funds will be transferred immediately
                                </p>
                                <Stack>
                                    <button
                                        className={styles.modalButton}
                                        onClick={() => {
                                            void onPurchase(true)
                                            setShowLoginConfirmPurchaseModal(
                                                false,
                                            )
                                        }}
                                    >
                                        Confirm
                                    </button>
                                </Stack>
                            </div>
                        </div>
                    )}

                    {showTransak && (
                        <Flex
                            alignItems={'center'}
                            justifyContent={'center'}
                            style={{
                                position: 'fixed',
                                inset: 0,
                                width: '100%',
                                height: '100%',
                                zIndex: 1000,
                                overflow: 'hidden',
                                background: 'rgba(0,0,0,0.5)',
                            }}
                            onClick={() => {
                                setShowTransak(false)
                            }}
                        >
                            <Box
                                style={{
                                    width: '90%',
                                    maxWidth: '500px',
                                    height: '80vh',
                                    border: 'none',
                                    boxShadow: '0 0 15px #1461db',
                                    borderRadius: '15px',
                                }}
                                position={'relative'}
                            >
                                <Flex
                                    position={'absolute'}
                                    top={-16}
                                    right={-16}
                                    background={'rgba(0,0,0,0.4)'}
                                    borderRadius={'50%'}
                                    cursor={'pointer'}
                                    w={'32px'}
                                    h={'32px'}
                                    alignItems={'center'}
                                    justifyContent={'center'}
                                >
                                    <CloseIcon />
                                </Flex>
                                <iframe
                                    src={`${process.env.NEXT_PUBLIC_TRANSAC_URL}?${transacQueryOptions}`}
                                    allow="camera;microphone;fullscreen;payment"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        borderRadius: '15px',
                                    }}
                                ></iframe>
                            </Box>
                        </Flex>
                    )}
                </>
            )}
        </>
    )
}
export default observer(BuyButton)
