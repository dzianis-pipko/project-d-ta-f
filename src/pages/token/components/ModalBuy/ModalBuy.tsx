'use client'

import React, { useEffect, useState } from 'react'

import { Token } from '@/api/drops'

import {
    CancelListing,
    ConfirmModal,
    ListForSaleModal,
    MoonpayWrapper,
    PurchaseModal,
    TransactionProcessing,
    VerifyIdentityModal,
} from './parts'
import TransactionSuccess from './parts/TransactionSuccess/TransactionSuccess'
import { Modal } from '@chakra-ui/modal'
import { Flex, ModalOverlay } from '@chakra-ui/react'

interface ModalBuyProps {
    isOpen: boolean
    onClose: () => void
    initialToken: Token
    mode?: 'light' | 'dark'
}

export enum StepBuyT {
    Purchase = 'Purchase',
    VerifyIdentity = 'VerifyIdentity',
    Confirm = 'Confirm',
    TransactionProcessing = 'TransactionProcessing',
    TransactionSuccess = 'TransactionSuccess',
    ListForSale = 'ListForSale',
    CancelListing = 'CancelListing',
    Moonpay = 'Moonpay',
}

const testList = [
    StepBuyT.Purchase,
    StepBuyT.VerifyIdentity,
    StepBuyT.Confirm,
    StepBuyT.TransactionProcessing,
    StepBuyT.TransactionSuccess,
    StepBuyT.ListForSale,
    StepBuyT.CancelListing,
    StepBuyT.Moonpay,
]

const ModalBuy: React.FC<ModalBuyProps> = ({
    isOpen,
    mode,
    initialToken,
    onClose,
}) => {
    const [stepModal, setStepModal] = useState<StepBuyT>(StepBuyT.Purchase)
    const [typeConfirm, setTypeConfirm] = useState<'transaction' | 'listing'>(
        'transaction',
    )
    const [typeList, setTypeList] = useState<'sale' | 'adjust'>('sale')

    useEffect(() => {
        const originalStyle = window.getComputedStyle(document.body).overflow

        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = originalStyle
        }

        return () => {
            setStepModal(StepBuyT.Purchase)
            setTypeConfirm('transaction')
            setTypeList('sale')
            document.body.style.overflow = originalStyle
        }
    }, [isOpen])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }

        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, onClose])

    const [isOpenMenu, setIsOpenMenu] = useState(false)

    if (!isOpen) return null

    const toggleButton = () => {
        setIsOpenMenu(!isOpenMenu)
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered closeOnEsc>
            <ModalOverlay
                minW={'100%'}
                minH={'100%'}
                bg={'rgba(255, 255, 255, 0.2)'}
                backdropFilter={'blur(10px)'}
                onClick={onClose}
            />
            <button
                style={{
                    position: 'absolute',
                    top: 10,
                    left: isOpen ? 270 : 10,
                    zIndex: 2001,
                    padding: '10px 20px',
                    cursor: 'pointer',
                    background: 'white',
                    border: '1px solid black',
                }}
                onClick={toggleButton}
            >
                {isOpenMenu ? 'Закрыть' : 'Открыть'}
            </button>
            <div
                style={{
                    position: 'absolute',
                    left: isOpenMenu ? '10px' : '-400px',
                    top: 10,
                    display: 'flex',
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    flexDirection: 'column',
                    flexWrap: 'wrap',
                    gap: 5,
                    minWidth: 250,
                    transition: 'left 0.5s ease',
                    zIndex: 2000,
                }}
            >
                {testList.map((item) => (
                    <Flex
                        // flexDir={'column'}
                        gap={'8px'}
                        alignItems={'center'}
                        justifyContent={'center'}
                        key={item}
                        onClick={() => setStepModal(item)}
                    >
                        <p
                            style={{
                                width: '100%',
                                padding: 5,
                                cursor: 'pointer',
                                border: '1px solid black',
                                background:
                                    item === stepModal
                                        ? 'greenyellow'
                                        : 'white',
                            }}
                        >
                            {item}
                        </p>
                        {(item === 'Confirm' ||
                            item === 'TransactionProcessing' ||
                            item === StepBuyT.TransactionSuccess) && (
                            <>
                                <p
                                    style={{
                                        width: '100%',
                                        padding: 10,
                                        cursor: 'pointer',
                                        border: '1px solid black',
                                        background:
                                            'transaction' === typeConfirm
                                                ? 'greenyellow'
                                                : 'white',
                                    }}
                                    onClick={() =>
                                        setTypeConfirm('transaction')
                                    }
                                >
                                    Transaction
                                </p>
                                <p
                                    style={{
                                        width: '100%',
                                        padding: 10,
                                        cursor: 'pointer',
                                        border: '1px solid black',
                                        background:
                                            'listing' === typeConfirm
                                                ? 'greenyellow'
                                                : 'white',
                                    }}
                                    onClick={() => setTypeConfirm('listing')}
                                >
                                    Listing
                                </p>
                            </>
                        )}
                        {item === 'ListForSale' && (
                            <>
                                <p
                                    style={{
                                        width: '100%',
                                        padding: 10,
                                        cursor: 'pointer',
                                        border: '1px solid black',
                                        background:
                                            'sale' === typeList
                                                ? 'greenyellow'
                                                : 'white',
                                    }}
                                    onClick={() => setTypeList('sale')}
                                >
                                    Sale
                                </p>
                                <p
                                    style={{
                                        width: '100%',
                                        padding: 10,
                                        cursor: 'pointer',
                                        border: '1px solid black',
                                        background:
                                            'adjust' === typeList
                                                ? 'greenyellow'
                                                : 'white',
                                    }}
                                    onClick={() => setTypeList('adjust')}
                                >
                                    Adjust
                                </p>
                            </>
                        )}
                    </Flex>
                ))}
            </div>

            {stepModal === StepBuyT.Purchase && (
                <PurchaseModal
                    mode={mode}
                    onClose={onClose}
                    initialToken={initialToken}
                    setStepModal={setStepModal}
                />
            )}
            {stepModal === StepBuyT.VerifyIdentity && (
                <VerifyIdentityModal mode={mode} onClose={onClose} />
            )}
            {stepModal === StepBuyT.Confirm && (
                <ConfirmModal
                    initialToken={initialToken}
                    mode={mode}
                    onClose={onClose}
                    typeConfirm={typeConfirm}
                    setStepModal={setStepModal}
                />
            )}
            {stepModal === StepBuyT.TransactionProcessing && (
                <TransactionProcessing
                    mode={mode}
                    initialToken={initialToken}
                    setStepModal={setStepModal}
                    onClose={onClose}
                    typeConfirm={typeConfirm}
                />
            )}
            {stepModal === StepBuyT.TransactionSuccess && (
                <TransactionSuccess
                    mode={mode}
                    onClose={onClose}
                    setStepModal={setStepModal}
                    initialToken={initialToken}
                    typeConfirm={typeConfirm}
                />
            )}
            {stepModal === StepBuyT.ListForSale && (
                <ListForSaleModal
                    mode={mode}
                    onClose={onClose}
                    initialToken={initialToken}
                    setStepModal={setStepModal}
                    typeList={typeList}
                />
            )}
            {stepModal === StepBuyT.CancelListing && (
                <CancelListing
                    mode={mode}
                    onClose={onClose}
                    setStepModal={setStepModal}
                />
            )}
            {stepModal === StepBuyT.Moonpay && (
                <MoonpayWrapper
                    mode={mode}
                    initialToken={initialToken}
                    onClose={onClose}
                    setStepModal={setStepModal}
                />
            )}
        </Modal>
    )
}

export default ModalBuy
