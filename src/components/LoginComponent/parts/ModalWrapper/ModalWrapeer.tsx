import React, { PropsWithChildren, useMemo } from 'react'
import cn from 'classnames'
import {
    Button,
    Flex,
    ModalBody,
    ModalContent,
    ModalHeader,
    ModalOverlay,
} from '@chakra-ui/react'
import { useRouter } from 'next/router'

import useBreakpoints from '@/utils/hooks/useBreakpoints'

import { CrossMenuIcon, LogoIcon, LogoIconRed } from '@/assets'

import styles from '../../LoginComponent.module.scss'

interface Props {
    onClose: () => void
    mode?: 'light' | 'dark'
    className?: string
}

const ModalWrapper: React.FC<PropsWithChildren<Props>> = ({
    onClose,
    mode = 'light',
    className,
    children,
}) => {
    const { isMobile } = useBreakpoints()
    const router = useRouter()

    const logoEl = useMemo(() => {
        switch (mode) {
            case 'dark':
                return <LogoIcon />
            case 'light':
                return <LogoIconRed />
        }
    }, [mode])

    return (
        <>
            <ModalOverlay className={styles.modalWrapper} onClick={onClose} />
            <ModalContent>
                <Flex
                    flexDir="column"
                    gap={24}
                    justifyContent="flex-start"
                    alignItems="center"
                    className={cn(
                        styles.modal,
                        {
                            [styles.modal_mobile]: isMobile,
                        },
                        className,
                    )}
                >
                    <ModalHeader
                        w={'100%'}
                        display={'flex'}
                        justifyContent={isMobile ? 'space-between' : 'flex-end'}
                        className={cn({
                            [styles.modalHeader_mobile]: isMobile,
                        })}
                    >
                        {isMobile && (
                            <div
                                onClick={async () => {
                                    await router.push('/')
                                    onClose()
                                }}
                            >
                                {logoEl}
                            </div>
                        )}

                        <Button
                            className={styles.closeButton}
                            aria-label="Close"
                            type="button"
                            onClick={onClose}
                        >
                            <CrossMenuIcon />
                        </Button>
                    </ModalHeader>
                    <ModalBody
                        display={'flex'}
                        flexDir="column"
                        gap={24}
                        justifyContent="flex-start"
                        alignItems="center"
                        w={'100%'}
                        h={'100%'}
                    >
                        {children}
                    </ModalBody>
                </Flex>
            </ModalContent>
        </>
    )
}

export default ModalWrapper
