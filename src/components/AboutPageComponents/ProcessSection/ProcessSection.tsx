import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './ProcessSection.module.scss'
import React from 'react'
import { Box, Flex } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { TitleComponent } from '@/components/TitleComponent/TitleComponent'
import { ProcessCard } from '@/components/ProcessCard/ProcessCard'

export const ProcessSection = () => {
    const { isMobile } = useBreakpoints()

    return (
        <div className={styles.container}>
            <ContentContainer>
                <Flex
                    id="benefitsContainer"
                    flexDirection={isMobile ? 'column' : 'row'}
                    gap={isMobile ? 32 : 0}
                    w={'100%'}
                >
                    <Flex
                        w={isMobile ? '100%' : '50%'}
                        height={'100%'}
                        // position={'relative'}
                    >
                        <Flex
                            id="benefitsHeader"
                            w={'100%'}
                            flexDir={'column'}
                            alignSelf={'flex-start'}
                            className={styles.stickyHeader}
                        >
                            <TitleComponent
                                title={'PROCESS'}
                                isButtonLink={false}
                            />
                            <h4>
                                We practice an individual approach to all
                                collectors, curators and artists alike, focusing
                                on creating memorable encounters with digital
                                art.
                            </h4>
                        </Flex>
                    </Flex>

                    <Flex
                        w={isMobile ? '100%' : '50%'}
                        flexDir={'column'}
                        gap={32}
                    >
                        <ProcessCard
                            indicate={'01'}
                            text={
                                'TAEX enlists qualified digital art curators and an expert board'
                            }
                        />
                        <Box
                            w={'100%'}
                            h={1}
                            alignSelf={'stretch'}
                            backgroundColor={'#F2F2F2'}
                        />
                        <ProcessCard
                            indicate={'02'}
                            text={
                                'Using strict selection criteria, curators and board members attract leading digital artists'
                            }
                        />
                        <Box
                            w={'100%'}
                            h={1}
                            alignSelf={'stretch'}
                            backgroundColor={'#F2F2F2'}
                        />
                        <ProcessCard
                            indicate={'03'}
                            text={
                                'Together with TAEX they work to create a timeless collection on the blockchain'
                            }
                        />
                        <Box
                            w={'100%'}
                            h={1}
                            alignSelf={'stretch'}
                            backgroundColor={'#F2F2F2'}
                        />
                        <ProcessCard
                            indicate={'04'}
                            text={
                                'The collection is released, available for purchase by crypto or card'
                            }
                        />
                        <Box
                            w={'100%'}
                            h={1}
                            alignSelf={'stretch'}
                            backgroundColor={'#F2F2F2'}
                        />
                        <ProcessCard
                            indicate={'05'}
                            text={
                                'Artists and curators enjoy global exposure, and the collectors — exclusive benefits'
                            }
                        />
                    </Flex>
                </Flex>
            </ContentContainer>
        </div>
    )
}
