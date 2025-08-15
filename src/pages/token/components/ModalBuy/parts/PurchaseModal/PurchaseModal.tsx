import React, { useState } from 'react'
import { Token } from '@/api/drops'
import { Center, Flex } from '@chakra-ui/react'
import cn from 'classnames'
import Link from 'next/link'

import { Wrapper } from '..'
import { RadioButton } from '@/components/RadioButton/RadioButton'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import { DropCardMedia } from '@/components/DropCard/components/DropCardMedia'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

import { CheckboxOff, CheckboxOn } from '@/assets'

import { StepBuyT } from '../../ModalBuy'

import s from './styles.module.scss'

const methodOptions = [
    { label: 'Crypto', value: 'wallet' },
    {
        label: 'Debit or credit card',
        value: 'moonpay',
    },
] as const

type MethodType = (typeof methodOptions)[number]

interface PurchaseModalProps {
    initialToken: Token
    mode?: 'light' | 'dark'
    onClose: () => void
    setStepModal: React.Dispatch<React.SetStateAction<StepBuyT>>
}

const PurchaseModal: React.FC<PurchaseModalProps> = ({
    initialToken,
    onClose,
    mode,
    setStepModal,
}) => {
    const [method, setMethod] = useState<MethodType>({
        label: 'Crypto',
        value: 'wallet',
    })
    const [isChecked, setIsChecked] = useState(true)

    const { isMobile } = useBreakpoints()

    const onClickPurchase = () => {
        if (method?.value === 'moonpay') {
            setStepModal(StepBuyT.Moonpay)
        }
    }

    return (
        <Wrapper
            title={'Make a purchase'}
            mode={mode}
            onClose={onClose}
            className={s.wrapper}
        >
            <Flex
                flexDir={isMobile ? 'column' : 'row'}
                alignItems={isMobile ? 'stretch' : 'flex-start'}
                w={isMobile ? '100%' : 864}
                minH={isMobile ? '100%' : 'auto'}
                gap={isMobile ? 24 : 32}
                pt={8}
            >
                <Flex
                    className={s.sectionStart}
                    w={isMobile ? '100%' : '416px'}
                    flexDir={'column'}
                    gap={isMobile ? 24 : 32}
                >
                    <Center className={s.imgBlock} w={'100%'}>
                        <DropCardMedia
                            playVideo
                            fullscreenOnClick
                            drop={initialToken}
                            className={s.media}
                            onlyContent
                        />
                    </Center>
                </Flex>
                <Flex
                    gap={isMobile ? 24 : 32}
                    w={isMobile ? '100%' : '416px'}
                    flex={1}
                    flexDir={'column'}
                    className={s.sectionStart}
                >
                    <Flex
                        className={s.descriptionBlock}
                        flexDir={'column'}
                        gap={16}
                        w={'100%'}
                    >
                        <p className={s.tokenName}>{initialToken?.name}</p>
                        <Flex gap={8}>
                            <span className={s.priceResult}>${'2421'}</span>
                            <span className={s.priceToken}>{'1.0'} ETH</span>
                            <span className={s.priceError}>
                                Insufficient funds
                            </span>
                        </Flex>
                    </Flex>
                    <Flex
                        className={cn(s.descriptionBlock, s.methodBlock)}
                        flexDir={'column'}
                        gap={8}
                        w={'100%'}
                    >
                        <p className={s.methodTitle}>PAYMENT METHOD</p>
                        {methodOptions.map((item) => (
                            <Flex
                                gap={8}
                                key={item.value}
                                alignItems={'center'}
                            >
                                <RadioButton
                                    checked={item === method}
                                    onChange={() => setMethod(item)}
                                />
                                <p
                                    className={cn(s.methodText, {
                                        [s.methodText__noCheked]:
                                            method && item !== method,
                                    })}
                                >
                                    {item.label}
                                </p>
                            </Flex>
                        ))}
                    </Flex>
                    <Flex
                        className={cn(s.descriptionBlock, s.footerBlock)}
                        flexDir={'column'}
                        gap={24}
                        w={'100%'}
                    >
                        <div className={s.checkboxBlock}>
                            <div
                                className={s.chekbox}
                                onClick={() => setIsChecked((prev) => !prev)}
                            >
                                {isChecked ? <CheckboxOn /> : <CheckboxOff />}
                            </div>
                            <p className={cn(s.checkboxText)}>
                                I agree to the TAEX.com{' '}
                                <Link
                                    className={s.link}
                                    href={'/terms_of_service'}
                                >
                                    Terms of Service
                                </Link>{' '}
                                and{' '}
                                <Link
                                    className={s.link}
                                    href={'/privacy_policy'}
                                >
                                    Privacy Policy
                                </Link>
                            </p>
                        </div>
                        <DefaultButton
                            mode={'black'}
                            onClick={onClickPurchase}
                            className={s.btn}
                        >
                            Complete purchase
                        </DefaultButton>
                    </Flex>
                </Flex>
            </Flex>
        </Wrapper>
    )
}

export default PurchaseModal
