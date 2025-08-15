import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './HowToEnterSection.module.scss'
import React from 'react'
import { PencilIcon, PrizIcon } from '@/assets'
import { Flex } from '@chakra-ui/react'
import { TitleComponent } from '@/components/TitleComponent/TitleComponent'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import Link from 'next/link'

export const HowToEnterSection = () => {
    const { isMobile } = useBreakpoints()
    return (
        <div className={styles.container}>
            <ContentContainer>
                <Flex direction={'column'} w={'100%'}>
                    <TitleComponent
                        title={'HOW TO ENTER'}
                        isButtonLink={false}
                    />
                    <Flex
                        flexDirection={isMobile ? 'column' : 'row'}
                        justifyContent={
                            isMobile ? 'flex-start' : 'space-between'
                        }
                        gap={64}
                    >
                        <Flex
                            flexDir={'column'}
                            gap={16}
                            width={isMobile ? '100%' : '50%'}
                        >
                            <Flex flexDir={'column'} gap={24}>
                                <PrizIcon />
                                <span>ROUTE 1</span>
                            </Flex>

                            <p>
                                Purchase any TAEX artwork and you are
                                automatically a member!
                                <br />
                                You will receive a welcome email to guide you.
                            </p>
                        </Flex>
                        <Flex
                            flexDir={'column'}
                            gap={16}
                            width={isMobile ? '100%' : '50%'}
                        >
                            <Flex flexDir={'column'} gap={24}>
                                <PencilIcon />
                                <span>ROUTE 2</span>
                            </Flex>
                            <p>
                                Click the “Apply now” button and fill in a
                                simple and quick questionnaire. We will review
                                your application within 10 business days.
                            </p>
                        </Flex>
                    </Flex>
                    <Flex
                        alignItems={'center'}
                        justifyContent={'center'}
                        mt={64}
                        width={'100%'}
                    >
                        <Link
                            href={
                                'https://6kdkkh9ypk4.typeform.com/to/xMDg1dRa?typeform-source=onepix.planfix.com'
                            }
                            target="_blank"
                            className={styles.link}
                        >
                            <button
                                className={styles.sendButton}
                                type={'submit'}
                            >
                                {'APPLY NOW'}
                            </button>
                        </Link>
                    </Flex>
                </Flex>
            </ContentContainer>
        </div>
    )
}
