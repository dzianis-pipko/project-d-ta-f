import React from 'react'
import dynamic from 'next/dynamic'

import { StepBuyT } from '../../ModalBuy'
import { Token } from '@/api/drops'
import { Center, ModalContent } from '@chakra-ui/react'

import s from './styles.module.scss'

const MoonPayNftCheckoutWidget = dynamic(
    () =>
        import('@moonpay/moonpay-react').then(
            (mod) => mod.MoonPayNftCheckoutWidget,
        ),
    { ssr: false },
)

interface Props {
    setStepModal: React.Dispatch<React.SetStateAction<StepBuyT>>
    mode?: 'light' | 'dark'
    initialToken: Token
    onClose: () => void
}

const MoonpayWrapper: React.FC<Props> = ({
    // mode,
    onClose,
    // initialToken,
    setStepModal,
}) => {
    const [visibleMoonpay, setVisibleMoonpay] = React.useState(true)

    return (
        <ModalContent
            display={'flex'}
            justifyContent={'center'}
            alignItems={'center'}
            position="fixed"
            top="0"
            left="0"
            right="0"
            bottom="0"
            onClick={onClose}
        >
            <Center
                minWidth={'min-content'}
                minHeight={'min-content'}
                className={s.blockMoonpay}
            >
                <MoonPayNftCheckoutWidget
                    variant="embedded"
                    baseCurrencyCode="usd"
                    visible={visibleMoonpay}
                    contractAddress={'0xMoonPayShowcase'}
                    tokenId={'1'}
                    onCloseOverlay={() => setVisibleMoonpay(false)}
                    onTransactionCreated={async (transaction) => {
                        console.log('Transaction created:', transaction)
                    }}
                    onTransactionCompleted={async (transaction) => {
                        if (transaction) {
                            setStepModal(StepBuyT.TransactionSuccess)
                        }
                    }}
                    style={{
                        zIndex: 1000,
                        minWidth: 'min-content',
                        minHeight: 'min-content',
                        height: '700px',
                        margin: '0',
                    }}
                />
            </Center>
        </ModalContent>
    )
}

export default MoonpayWrapper
