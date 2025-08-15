import React from 'react'

import { Flex } from '@chakra-ui/react'

import { Wrapper } from '../index'
import { StepBuyT } from '../../ModalBuy'
import { DropCardMedia } from '@/components/DropCard/components/DropCardMedia'

import { Token } from '@/api/drops'

import s from './styles.module.scss'

interface ConfirmModalProps {
    initialToken: Token
    mode?: 'light' | 'dark'
    onClose: () => void
    setStepModal: React.Dispatch<React.SetStateAction<StepBuyT>>
    typeConfirm: 'transaction' | 'listing'
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
    mode,
    onClose,
    initialToken,
    typeConfirm,
}) => {
    return (
        <Wrapper
            mode={mode}
            onClose={onClose}
            className={s.wrapper}
            hasLogo={false}
        >
            <Flex flexDir={'column'} alignItems={'center'} gap={24}>
                <p className={s.title}>
                    Confirm{' '}
                    {typeConfirm === 'transaction' ? 'transaction' : 'listing'}
                </p>
                <Flex
                    justifyContent={'center'}
                    alignItems={'center'}
                    className={s.contentWrapper}
                >
                    <DropCardMedia
                        playVideo
                        fullscreenOnClick
                        drop={initialToken}
                        className={s.media}
                        onlyContent
                    />
                </Flex>
                <Flex
                    flexDir={'column'}
                    gap={16}
                    justifyContent={'center'}
                    alignItems={'center'}
                >
                    <p className={s.tokenName}>{initialToken.name}</p>
                    <Flex
                        gap={8}
                        alignItems={'center'}
                        justifyContent={'center'}
                    >
                        <span className={s.priceResult}>${'2421'}</span>
                        <span className={s.priceToken}>{'1.0'} ETH</span>
                    </Flex>
                </Flex>

                <p className={s.bottomText}>
                    {typeConfirm === 'transaction'
                        ? 'You’ll be asked to confirm this purchase from your wallet.'
                        : 'You will be asked to confirm this listing from your wallet.'}
                </p>
            </Flex>
        </Wrapper>
    )
}

export default ConfirmModal
