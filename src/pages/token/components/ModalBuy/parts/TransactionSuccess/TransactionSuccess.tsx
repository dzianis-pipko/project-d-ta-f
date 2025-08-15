import React from 'react'
import { Button, Center, Flex } from '@chakra-ui/react'

import { Wrapper } from '../'
import { DropCardMedia } from '@/components/DropCard/components/DropCardMedia'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'

import useBreakpoints from '@/utils/hooks/useBreakpoints'

import { StepBuyT } from '../../ModalBuy'
import { Token } from '@/api/drops'

import { DownloadIcon, ShareArticle } from '@/assets'

import s from './styles.module.scss'

interface TransactionSuccessProps {
    initialToken: Token
    mode?: 'light' | 'dark'
    onClose: () => void
    setStepModal: React.Dispatch<React.SetStateAction<StepBuyT>>
    typeConfirm: 'transaction' | 'listing'
}

const TransactionSuccess: React.FC<TransactionSuccessProps> = ({
    mode,
    onClose,
    initialToken,
    typeConfirm,
}) => {
    const { isMobile } = useBreakpoints()

    return (
        <Wrapper mode={mode} onClose={onClose} className={s.wrapper}>
            <Flex
                flexDir={'column'}
                alignItems={'center'}
                justifyContent={'center'}
                gap={24}
                minH={'100%'}
                mb={isMobile ? 56 : 0}
            >
                <p className={s.title}>
                    Your{' '}
                    {typeConfirm === 'transaction' ? 'transaction' : 'listing'}{' '}
                    is {isMobile && <br />}
                    complete!
                </p>
                {typeConfirm === 'transaction' && (
                    <p className={s.text}>
                        You will receive the artwork download link to your
                        email.
                    </p>
                )}
                <Center w={'100%'} className={s.contentBlock}>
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
                </Center>

                <p className={s.name}>{initialToken.name}</p>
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
                <Button className={s.share} gap={16}>
                    <div className={s.shareIcon}>
                        <ShareArticle />
                    </div>
                    Share
                </Button>
                <Flex
                    className={s.btnBlock}
                    flexDir={'column'}
                    gap={isMobile ? 8 : 16}
                    w={'100%'}
                >
                    {typeConfirm === 'transaction' ? (
                        <>
                            <DefaultButton
                                mode={'black'}
                                className={s.btnBlack}
                                onClick={() => ''}
                            >
                                List for sale
                            </DefaultButton>
                            <DefaultButton
                                mode={'default'}
                                className={s.btnDefault}
                            >
                                <DownloadIcon />
                                Download artwork
                            </DefaultButton>
                        </>
                    ) : (
                        <>
                            <DefaultButton
                                mode={'black'}
                                className={s.btnBlack}
                                onClick={() => ''}
                            >
                                Adjust Price
                            </DefaultButton>
                            <DefaultButton
                                mode={'default'}
                                className={s.btnDefault}
                            >
                                Cancel Listing
                            </DefaultButton>
                        </>
                    )}
                </Flex>
            </Flex>
        </Wrapper>
    )
}

export default TransactionSuccess
