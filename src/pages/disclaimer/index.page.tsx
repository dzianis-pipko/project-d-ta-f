import styles from './Disclaimer.module.scss'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { Box, Flex } from '@chakra-ui/react'
import { News, getNewsById } from '@/api/news'
import CleanTextComponent from '@/utils/CleanTextComponent'

interface IProps {
    newsItem: News
}

export const Disclaimer = ({ newsItem }: IProps) => {
    const { isMobile, isSmLg } = useBreakpoints()

    return (
        <>
            <HeaderNavigation mode={'light'} />

            <Flex
                mt={isMobile ? 80 : isSmLg ? 80 : 128}
                mb={isMobile ? 80 : isSmLg ? 16 : 64}
            >
                <ContentContainer>
                    <h1 className={styles.title}>Disclaimer</h1>
                </ContentContainer>
            </Flex>

            <ContentContainer>
                <Flex
                    pt={isMobile ? 0 : 64}
                    gap={isMobile ? 64 : isSmLg ? 80 : 128}
                    className={styles.content}
                >
                    <Flex className={styles.content__right}>
                        <div className={styles.contentTiny}>
                            <CleanTextComponent text={newsItem.text} />
                        </div>
                    </Flex>
                </Flex>
            </ContentContainer>

            <Flex mt={isMobile ? 80 : isSmLg ? 80 : 128}>
                <ContentContainer>
                    <Flex w={'100%'} flexDirection={'column'}>
                        <Box w={'100%'} h={1} background={'#D8D8D8'} mb={16} />
                        <Flex
                            className={styles.updatedContent}
                            gap={8}
                            alignItems={'center'}
                        >
                            <p>LAST UPDATED</p>
                            <p>APRIL 30, 2024</p>
                        </Flex>
                    </Flex>
                </ContentContainer>
            </Flex>

            <Footer mode={'light'} />
        </>
    )
}

export default Disclaimer

export async function getServerSideProps() {
    try {
        const newsItem = await getNewsById(Number(50))

        return {
            props: {
                newsItem,
            },
        }
    } catch (error) {
        console.error('Error fetching data:', error)

        return {
            props: {
                newsItem: null,
                error: 'Failed to fetch data',
            },
        }
    }
}
