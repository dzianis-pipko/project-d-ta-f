import { Center, Flex } from '@chakra-ui/react'
// import { useMemo } from 'react'
import styles from './CollectionsContent.module.scss'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { CollectionCard } from './CollectionCard'
import { CollectionTokens } from '@/api/collections'

interface IProps {
    tokens: CollectionTokens[]
    isGrid: boolean
    isMenuOpen: boolean
    // total: number
    // showMore: () => void
}

const CollectionsContent = ({
    tokens,
    // total,
    isGrid,
    isMenuOpen,
    // showMore,
}: IProps) => {
    const { isMobile, isSmLg } = useBreakpoints()

    // const getVisibleCount = () => {
    //     const counts = {
    //         smLg: { true: { true: 6, false: 4 }, false: { true: 9, false: 4 } },
    //         mobile: { true: 12, false: 6 },
    //         default: {
    //             true: { true: 9, false: 4 },
    //             false: { true: 12, false: 4 },
    //         },
    //     }

    //     if (isSmLg) {
    //         return counts.smLg[String(isMenuOpen)][String(isGrid)]
    //     } else if (isMobile) {
    //         return counts.mobile[String(isGrid)]
    //     } else {
    //         return counts.default[String(isMenuOpen)][String(isGrid)]
    //     }
    // }

    // const initialVisibleCount = getVisibleCount()

    // const [visibleCount, setVisibleCount] = useState(9)
    // const tokensToRender = tokens

    // const items = useMemo(() => {
    //     return (
    //         tokensToRender
    //             // .slice(0, 12)
    //             .map((token) => (
    //                 <CollectionCard
    //                     customLink={`/collection/${token.id}`}
    //                     key={token.id}
    //                     collection={token}
    //                     containerMod={true}
    //                     isGrid={isGrid}
    //                     isMenuOpen={isMenuOpen}
    //                 />
    //             ))
    //     )
    // }, [tokensToRender, isGrid, isMenuOpen])

    // const increment = getVisibleCount()
    // const increment = 9

    // const showMore = () => {
    //     // setVisibleCount((prevCount) => prevCount + increment)
    // }

    const getFlexBasis = () => {
        if (!isGrid) {
            return '100%'
        }
        if (isMobile) {
            return 'calc(50% - 8px)'
        }
        if (isSmLg) {
            return isMenuOpen ? 'calc(50% - 8px)' : 'calc(33.333% - 16px)'
        }
        return isMenuOpen ? 'calc(33% - 16px)' : 'calc(25% - 18px)'
        // return isMenuOpen ? 'calc(25% - 18px)' : 'calc(33% - 16px)'
    }

    return (
        <Flex flexDir={'column'} gap={64} width={'100%'}>
            {tokens.length <= 1 ? (
                <Center h={'278px'} className={styles.noResults}>
                    Sorry, there are no results for these selected parameters
                </Center>
            ) : (
                <>
                    <Flex
                        flexWrap="wrap"
                        justifyContent="flex-start"
                        gap={isMobile ? 16 : isSmLg ? 16 : 24}
                        rowGap={isMobile ? 32 : isGrid ? 64 : 80}
                        className={
                            styles.eventCuratorsSelectionTokenCardModItem
                        }
                    >
                        {tokens.map((collection, index) => (
                            <Flex
                                key={index}
                                w={getFlexBasis()}
                                maxW={getFlexBasis()}
                                flexGrow={0}
                                flexShrink={0}
                            >
                                <CollectionCard
                                    customLink={`/collection/${collection.id}`}
                                    key={collection.id}
                                    collection={collection}
                                    containerMod={true}
                                    isGrid={isGrid}
                                    isMenuOpen={isMenuOpen}
                                />
                            </Flex>
                        ))}
                    </Flex>
                    {/* {visibleCount < tokensToRender.length && ( */}
                    {/* <Flex justifyContent="center" mt="20px">
                            <button
                                className={styles.showMoreBtn}
                                onClick={showMore}
                            >
                                <span>Show more</span>
                                <ArrowDown />
                            </button>
                        </Flex> */}
                    {/* )} */}
                </>
            )}
        </Flex>
    )
}

export default CollectionsContent
