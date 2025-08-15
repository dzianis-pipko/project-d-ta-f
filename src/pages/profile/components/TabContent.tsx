import { Box, Flex } from '@chakra-ui/react'
import { CollectionContent } from '@/pages/collection/components/CollectionContent'
import { CollectionTokens } from '@/api/collections'
import { useRouter } from 'next/navigation'
import styles from '../Profile.module.scss'

interface TabContentProps {
    activeTab: number
    collected: CollectionTokens[]
    favorites: CollectionTokens[]
    sales: CollectionTokens[]
    isGrid: boolean
    isMenuOpen: boolean
    isLoadingData: boolean
}

export const TabContent: React.FC<TabContentProps> = ({
    activeTab,
    collected,
    favorites,
    sales,
    isGrid,
    isMenuOpen,
    isLoadingData,
}) => {
    const router = useRouter()

    const content = (
        <Box width={'100%'}>
            <Flex width={'100%'}>
                <CollectionContent
                    tokens={
                        activeTab === 0
                            ? favorites
                            : activeTab === 1
                              ? favorites
                              : favorites
                    }
                    isGrid={isGrid}
                    isMenuOpen={isMenuOpen}
                />
            </Flex>
        </Box>
    )

    if (isLoadingData) {
        return (
            <Flex flex={1} justify="center" align="center" minH="400px">
                <Box
                    position="relative"
                    width="100%"
                    height="100%"
                    opacity={0.7}
                >
                    <Box
                        position="absolute"
                        top="0"
                        left="0"
                        right="0"
                        bottom="0"
                        backgroundColor="rgba(255, 255, 255, 0.8)"
                        zIndex="1"
                    />
                    {content}
                </Box>
            </Flex>
        )
    }

    const currentTokens =
        activeTab === 0 ? collected : activeTab === 1 ? favorites : sales

    return currentTokens.length > 0 ? (
        content
    ) : (
        <div className={styles.noContent}>
            {activeTab === 0
                ? 'No available collected yet'
                : activeTab === 1
                  ? 'No favorites yet'
                  : 'No sales yet'}
            <button
                className={styles.button}
                onClick={() => router.push('/collections')}
            >
                VIEW COLLECTIONS
            </button>
        </div>
    )
}
