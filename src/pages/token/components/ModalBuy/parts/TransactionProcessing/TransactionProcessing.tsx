import React from 'react'
import { Flex } from '@chakra-ui/react'

import { Wrapper } from '..'

import useBreakpoints from '@/utils/hooks/useBreakpoints'

import { StepBuyT } from '../../ModalBuy'
import { Token } from '@/api/drops'

import { LoaderRing } from '@/assets'

import s from './styles.module.scss'

interface TransactionProcessingProps {
    initialToken: Token
    mode?: 'light' | 'dark'
    onClose: () => void
    setStepModal: React.Dispatch<React.SetStateAction<StepBuyT>>
    typeConfirm: 'transaction' | 'listing'
}

const TransactionProcessing: React.FC<TransactionProcessingProps> = ({
    mode,
    onClose,
    initialToken,
    typeConfirm,
}) => {
    const { isMobile } = useBreakpoints()

    return (
        <Wrapper
            mode={mode}
            onClose={onClose}
            className={s.wrapper}
            hasLogo={false}
        >
            <Flex
                flexDir={'column'}
                alignItems={'center'}
                justifyContent={'center'}
                gap={24}
            >
                <p className={s.title}>
                    Your{' '}
                    {typeConfirm === 'transaction' ? 'transaction' : 'listing'}{' '}
                    is processing...
                </p>
                <div className={s.loader}>
                    <LoaderRing />
                </div>
                <Flex
                    justifyContent={'center'}
                    alignItems={'center'}
                    flexDir={'column'}
                    gap={isMobile ? 0 : 8}
                    className={s.text}
                >
                    <p>
                        Your{' '}
                        {typeConfirm === 'transaction'
                            ? 'transaction'
                            : 'listing'}{' '}
                        of <span>{initialToken.name}</span> is processing.
                    </p>
                    <p>It should be confirmed on the blockchain shortly.</p>
                </Flex>
                <Flex
                    className={s.transactionBlock}
                    flexDir={'column'}
                    gap={4}
                    alignItems={'center'}
                    justifyContent={'center'}
                >
                    <span className={s.transaction_title}>TRANSACTION ID</span>
                    <span className={s.transaction_text}>0xbc4...f13d</span>
                </Flex>
            </Flex>
        </Wrapper>
    )
}

export default TransactionProcessing
