import React from 'react'
import { Flex } from '@chakra-ui/react'

import { Wrapper } from '../index'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'

import { StepBuyT } from '../../ModalBuy'

import s from './styles.module.scss'
import cn from 'classnames'

interface CancelListingModal {
    onClose: () => void
    mode?: 'light' | 'dark'
    setStepModal: React.Dispatch<React.SetStateAction<StepBuyT>>
}

const CancelListing: React.FC<CancelListingModal> = ({ onClose, mode }) => {
    return (
        <Wrapper
            mode={mode}
            onClose={onClose}
            className={cn(s.wrapper, s.wrapper_cancel)}
            hasLogo={false}
        >
            <Flex flexDir={'column'} gap={24}>
                <p className={s.title}>Cancel listing?</p>
                <p className={cn(s.text, s.text_flex)}>
                    <span>
                        The listing will be removed. This action requires a
                        transaction and a payment for gas.
                    </span>
                    <span>You can relist the work for sale at any time.</span>
                </p>
                <DefaultButton className={s.btn} mode={'black'}>
                    Continue
                </DefaultButton>
            </Flex>
        </Wrapper>
    )
}

export default CancelListing
