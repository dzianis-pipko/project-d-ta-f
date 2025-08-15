import React, { PropsWithChildren, useMemo, useState } from 'react'
import {
    Button,
    Flex,
    ModalBody,
    ModalContent,
    ModalHeader,
} from '@chakra-ui/react'
import cn from 'classnames'
import { useRouter } from 'next/router'

import useBreakpoints from '@/utils/hooks/useBreakpoints'

import { CrossMenuIcon, LogoIcon, LogoIconRed } from '@/assets'

import s from './styles.module.scss'

type WrapperProps = {
    title?: string
    onClose: () => void
    hasLogo?: boolean
    mode?: 'light' | 'dark'
    className?: string
} & PropsWithChildren

const Wrapper: React.FC<WrapperProps> = ({
    title,
    onClose,
    className,
    mode = 'light',
    hasLogo = true,
    children,
}) => {
    const [hasLogoTitleBlock] = useState(hasLogo || !!title)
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
        <ModalContent
            w={'100vw'}
            h={'auto'}
            minW={'100%'}
            minH={'100vh'}
            maxH={'100vh'}
            display={'flex'}
            justifyContent={'center'}
            alignItems={'center'}
        >
            <Flex
                flexDir="column"
                gap={24}
                justifyContent="flex-start"
                alignItems="center"
                className={cn(
                    s.modal,
                    {
                        [s.modal_mobile]: isMobile,
                        [s.modal_mobile_full]: isMobile && hasLogoTitleBlock,
                    },
                    className,
                )}
            >
                <ModalHeader
                    w={'100%'}
                    justifyContent={
                        !hasLogoTitleBlock ? 'flex-end' : 'space-between'
                    }
                    alignItems={isMobile ? 'flex-start' : 'center'}
                    className={cn(s.header, {
                        [s.modalHeader_mobile]: isMobile,
                    })}
                >
                    {hasLogoTitleBlock && (
                        <Flex
                            className={s.wrapperBlock}
                            flexDir={'column'}
                            gap={24}
                        >
                            {isMobile && hasLogo && (
                                <div
                                    className={s.logo}
                                    onClick={async () => {
                                        await router.push('/')
                                        onClose()
                                    }}
                                >
                                    {logoEl}
                                </div>
                            )}
                            {title && <p className={s.titleModal}>{title}</p>}
                        </Flex>
                    )}

                    <Button
                        className={s.closeButton}
                        aria-label="Close"
                        type="button"
                        onClick={onClose}
                    >
                        <CrossMenuIcon />
                    </Button>
                </ModalHeader>
                <ModalBody w={'100%'} flex={'1'}>
                    {children}
                </ModalBody>
            </Flex>
        </ModalContent>
    )
}

export default Wrapper
