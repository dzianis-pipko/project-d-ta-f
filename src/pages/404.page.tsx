import { useRouter } from 'next/router'

import { Box, Flex } from '@chakra-ui/react'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Footer } from '@/components/Footer/Footer'

import useBreakpoints from '@/utils/hooks/useBreakpoints'

import React from 'react'

export default function NotFound() {
    const router = useRouter()
    const { isMobile } = useBreakpoints()
    const handleRedirect = async () => {
        await router.push('/')
    }

    return (
        <Flex
            justifyContent={'flex-start'}
            alignItems={'flex-start'}
            flexDir={'column'}
        >
            <HeaderNavigation
                logo={isMobile ? 'red' : undefined}
                mode={'light'}
            />
            <Box
                flexGrow={1}
                w={'100%'}
                mt={isMobile ? 80 : 128}
                mb={!isMobile ? 48 : undefined}
            >
                <ContentContainer>
                    <Flex
                        w={'100%'}
                        height={'100%'}
                        minH={500}
                        flexDir={'column'}
                        gap={isMobile ? 80 : 191}
                        justifyContent={'center'}
                        alignItems={'center'}
                    >
                        <Flex
                            w={'100%'}
                            height={'100%'}
                            minH={500}
                            flexDir={'column'}
                            gap={32}
                            justifyContent={'center'}
                            alignItems={'center'}
                        >
                            <p className={'notFound_title'}>Error 404</p>
                            <p className={'notFound_text'}>
                                This page doesn’t exist or was removed! <br />
                                We suggest you go back to the homepage.
                            </p>
                            <DefaultButton
                                mode={'black'}
                                className={'notFound_btn'}
                                onClick={handleRedirect}
                            >
                                back home
                            </DefaultButton>
                        </Flex>
                        <Box w={'100%'} h={1} className={'notFound_hr'} />
                    </Flex>
                </ContentContainer>
            </Box>

            <Footer mode={isMobile ? 'dark' : 'light'} />
        </Flex>
    )
}
