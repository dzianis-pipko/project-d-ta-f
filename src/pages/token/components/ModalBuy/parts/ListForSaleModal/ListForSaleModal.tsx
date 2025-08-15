import React, { useState } from 'react'
import cn from 'classnames'
import Link from 'next/link'
import { Center, Flex, Input } from '@chakra-ui/react'

import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { StepBuyT } from '@/pages/token/components/ModalBuy/ModalBuy'
import { DropCardMedia } from '@/components/DropCard/components/DropCardMedia'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import { Wrapper } from '../'
import Tooltip from '@/components/Tooltip/Tooltip'

import { TooltipIcon } from '@/assets'

import { Token } from '@/api/drops'

import s from './styles.module.scss'
import CustomCheckbox from '@/components/CustomCheckbox'

interface ListForSaleProps {
    initialToken: Token
    mode?: 'light' | 'dark'
    onClose: () => void
    setStepModal: React.Dispatch<React.SetStateAction<StepBuyT>>
    typeList: 'sale' | 'adjust'
}

const ListForSaleModal: React.FC<ListForSaleProps> = ({
    mode,
    onClose,
    initialToken,
    typeList,
}) => {
    const { isMobile } = useBreakpoints()
    const [isChecked, setIsChecked] = useState(true)

    return (
        <Wrapper
            mode={mode}
            title={typeList === 'sale' ? 'List for sale' : 'Adjust price'}
            onClose={onClose}
            className={s.wrapper}
        >
            <Flex
                flexDir={isMobile ? 'column' : 'row'}
                gap={isMobile ? 40 : 32}
                justifyContent={isMobile ? 'flex-start' : 'center'}
                w={'100%'}
                h={'100%'}
                alignItems={isMobile ? 'flex-start' : 'flex-start'}
            >
                <Flex
                    flexDir={isMobile ? 'column-reverse' : 'column'}
                    w={'100%'}
                    h={isMobile ? 'auto' : '100%'}
                    gap={32}
                >
                    <p className={s.title}>{initialToken.name}</p>
                    <Center className={s.mediaWrapper} w={'100%'}>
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
                    flexDir={'column'}
                    gap={32}
                    w={'100%'}
                    flex={isMobile ? 1 : ''}
                >
                    <Flex flexDir={'column'} className={s.inputBlock}>
                        <p className={s.titleInput}>LIST PRICE</p>
                        <Input className={s.input} placeholder={` 1.0 ETH`} />
                        <Flex gap={8} className={s.textInput}>
                            <span>Floor price</span>
                            <span>$2421</span>
                            <span>1.0 ETH</span>
                        </Flex>
                    </Flex>
                    <Flex
                        flexDir={'column'}
                        className={s.royaltiesBlock}
                        gap={16}
                    >
                        <div className={s.royaltiesTitle}>
                            ROYALTIES
                            <Tooltip label={'Test'}>
                                <TooltipIcon />
                            </Tooltip>
                        </div>
                        <Flex
                            flexDir={'column'}
                            gap={8}
                            w={'100%'}
                            className={s.royaltiesTextBlock}
                        >
                            <p className={s.royaltiesText}>
                                <span>Artist</span>
                                <span>7%</span>
                            </p>
                            <p className={s.royaltiesText}>
                                <span>TAEX</span>
                                <span>3%</span>
                            </p>
                        </Flex>
                    </Flex>
                    <Flex
                        justifyContent={'flex-start'}
                        alignItems={'flex-start'}
                        gap={24}
                        flexDir={'column'}
                        mt={'auto'}
                    >
                        <div className={s.checkboxBlock}>
                            <CustomCheckbox
                                w={isMobile ? 12 : 16}
                                h={isMobile ? 12 : 16}
                                isChecked={isChecked}
                                onToggle={() => setIsChecked((prev) => !prev)}
                            />
                            <p className={cn(s.checkboxText)}>
                                I agree to the TAEX.com{' '}
                                <Link
                                    className={s.link}
                                    href={'./terms_of_service'}
                                >
                                    Terms of Service
                                </Link>{' '}
                                and{' '}
                                <Link
                                    className={s.link}
                                    href={'./privacy_policy'}
                                >
                                    Privacy Policy
                                </Link>
                            </p>
                        </div>
                        <DefaultButton
                            mode={'black'}
                            className={s.btn}
                            disabled
                        >
                            COMPLETE {typeList === 'sale' ? 'LISTING' : ''}
                        </DefaultButton>
                    </Flex>
                </Flex>
            </Flex>
        </Wrapper>
    )
}

export default ListForSaleModal
