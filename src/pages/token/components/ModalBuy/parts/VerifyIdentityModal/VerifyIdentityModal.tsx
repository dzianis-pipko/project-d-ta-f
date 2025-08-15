import React from 'react'
import { Flex } from '@chakra-ui/react'

import { Wrapper } from '..'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'

import s from './styles.module.scss'

interface VerifyIdentityModalProps {
    mode?: 'light' | 'dark'
    onClose: () => void
}

const VerifyIdentityModal: React.FC<VerifyIdentityModalProps> = ({
    mode,
    onClose,
}) => {
    return (
        <Wrapper
            onClose={onClose}
            mode={mode}
            hasLogo={false}
            className={s.wrapper}
        >
            <Flex
                alignItems={'center'}
                justifyContent={'center'}
                className={s.sectionVerify}
                flexDir={'column'}
                gap={24}
            >
                <p className={s.title}>Verify identity</p>
                <p className={s.text}>
                    Your account currently enables you to buy artworks under
                    €1000. Please take a moment to verify your identity to
                    increase the limit.
                </p>
                <DefaultButton
                    mode={'black'}
                    onClick={() => ''}
                    className={s.btn}
                >
                    verify identity
                </DefaultButton>
            </Flex>
        </Wrapper>
    )
}

export default VerifyIdentityModal
