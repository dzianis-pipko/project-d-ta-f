import { Flex } from '@chakra-ui/react'
import { useMemo } from 'react'
import styles from './CollectionContent.module.scss'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { TokenCard } from '../TokenCard'
import { CollectionTokens } from '@/api/collections'

interface IProps {
    tokens: CollectionTokens[]
    isGrid: boolean
    isMenuOpen: boolean
}

const CollectionContent = ({ tokens, isGrid, isMenuOpen }: IProps) => {
    const { isMobile, isSmLg } = useBreakpoints()
    const tokensToRender = tokens

    const items = useMemo(() => {
        return (
            tokensToRender
                // .slice(0, visibleCount)
                .map((token) => (
                    <TokenCard
                        key={token.id}
                        token={token}
                        containerMod={true}
                        isGrid={isGrid}
                        isMenuOpen={isMenuOpen}
                        /* isCollection={true} */
                    />
                ))
        )
    }, [tokensToRender, isGrid, isMenuOpen])

    // const increment = 12

    // const showMore = () => {
    //     setVisibleCount((prevCount) => prevCount + increment)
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
    }

    const getRowGap = () => {
        if ((isMobile && isGrid) || (isMobile && !isGrid)) {
            return 32
        }

        if (isSmLg && isGrid) {
            return 64
        }

        if (isSmLg && !isGrid) {
            return 112
        }
        return isGrid ? 64 : 112
    }

    return (
        <Flex flexDir={'column'} gap={64} width={'100%'} paddingBottom={128}>
            <Flex
                flexWrap="wrap"
                justifyContent="flex-start"
                gap={isMobile ? 16 : isSmLg ? 16 : 24}
                rowGap={getRowGap()}
                className={styles.eventCuratorsSelectionTokenCardModItem}
            >
                {items.map((item, index) => (
                    <Flex
                        key={index}
                        w={getFlexBasis()}
                        maxW={getFlexBasis()}
                        flexGrow={0}
                        flexShrink={0}
                    >
                        {item}
                    </Flex>
                ))}
            </Flex>
            {/* {visibleCount < tokensToRender.length && (
                <Flex justifyContent="center" mt="20px">
                    <button className={styles.showMoreBtn} onClick={showMore}>
                        <span>Show more</span>
                        <ArrowDown />
                    </button>
                </Flex>
            )} */}
        </Flex>
    )
}

export default CollectionContent
