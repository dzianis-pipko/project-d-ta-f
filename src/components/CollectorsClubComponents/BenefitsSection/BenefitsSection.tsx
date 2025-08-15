import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './BenefitsSection.module.scss'
import React from 'react'
import { Box, Flex } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { TitleComponent } from '@/components/TitleComponent/TitleComponent'
import { BenefitCard } from '@/components/BenefitCard/BenefitCard'

export const BenefitsSection = () => {
    const { isMobile } = useBreakpoints()

    return (
        <div className={styles.container}>
            <ContentContainer>
                <Flex
                    id="benefitsContainer"
                    flexDirection={isMobile ? 'column' : 'row'}
                    gap={isMobile ? 48 : 0}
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
                                title={'BENEFITS'}
                                isButtonLink={false}
                            />
                            <h4>
                                Enjoy early-bird access to collection,
                                invitations to private art events, blockchain
                                facilitation, and real-life meetings with our
                                curators and artists.
                            </h4>
                        </Flex>
                    </Flex>

                    <Flex
                        w={isMobile ? '100%' : '50%'}
                        flexDir={'column'}
                        gap={32}
                    >
                        <BenefitCard
                            indicate={'01'}
                            text={
                                'Unlock early-bird access to collections and exclusive unreleased artworks by world-renowned artists.'
                            }
                        />
                        <Box
                            w={'100%'}
                            h={1}
                            alignSelf={'stretch'}
                            backgroundColor={'#F2F2F2'}
                        />
                        <BenefitCard
                            indicate={'02'}
                            text={
                                'Access private club events all around the world and blockchain, and receive invitations to leading art events.'
                            }
                        />
                        <Box
                            w={'100%'}
                            h={1}
                            alignSelf={'stretch'}
                            backgroundColor={'#F2F2F2'}
                        />
                        <BenefitCard
                            indicate={'03'}
                            text={
                                'Get exclusive content and behind-the-scenes from our curators and experts via Club Newsletter.'
                            }
                        />
                        <Box
                            w={'100%'}
                            h={1}
                            alignSelf={'stretch'}
                            backgroundColor={'#F2F2F2'}
                        />
                        <BenefitCard
                            indicate={'04'}
                            text={
                                'Receive advice and support from our curators and art advisors in maintaining and expanding your collection.'
                            }
                        />
                        <Box
                            w={'100%'}
                            h={1}
                            alignSelf={'stretch'}
                            backgroundColor={'#F2F2F2'}
                        />
                        <BenefitCard
                            indicate={'05'}
                            text={
                                'Get blockchain assistance, including setting up your crypto wallet, storing and showcasing your NFTs, and more.'
                            }
                        />
                    </Flex>
                </Flex>
            </ContentContainer>
        </div>
    )
}
