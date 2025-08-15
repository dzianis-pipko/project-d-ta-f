import { getDrops, getFutureDrops, Token } from '@/api/drops'

import axios from 'axios'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import React, { useCallback, useEffect, useState } from 'react'
import styles from './TokenPageComponentItem.module.scss'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Box } from '@chakra-ui/react'
import { Footer } from '@/components/Footer/Footer'
import { observer } from 'mobx-react'
/* import ActivitySection from './ActivitySection/ActivitySection' */
import CuratorialSection from './CuratorialSection/CuratorialSection'
import HeaderSection from './HeaderSection/HeaderSection'
import { Collection } from './Collection/Collection'
import { TokenWithLink } from '@/pages/artist/components/artistPage'
import { CuratorsSelection } from '@/components/MainPageComponents/CuratorsSelection/CuratorsSelection'

// export interface TokenWithLink extends Token {
//     link: string | null
// }

interface IProps {
    id: number
    initialToken: Token
}

const TokenPageComponentItem = ({ initialToken, id }: IProps) => {
    const { isMobile, isSmLg } = useBreakpoints()
    const [token] = useState(initialToken)
    const [collectionTokens, setCollectionTokens] = useState<Token[]>([])
    const [tokens, setTokens] = useState<TokenWithLink[]>([])

    const getCollectionTokens = useCallback(async (tokenId: number) => {
        try {
            const { data: collections } = await axios.get(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/collections?token=${tokenId}`,
            )

            if (collections && collections.data.length > 0) {
                const latestCollection = collections.data.sort(
                    (a, b) =>
                        new Date(b.date).getTime() - new Date(a.date).getTime(),
                )[0]

                const { data: collectionTokensResponse } = await axios.get(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/tokens?collection=${latestCollection.id}`,
                )
                setCollectionTokens(collectionTokensResponse.data)
            }
        } catch (error) {
            console.error('Error fetching collection tokens:', error)
        }
    }, [])

    const getColletions = useCallback(async () => {
        try {
            const [drops, futureDrops] = await Promise.all([
                getDrops(),
                getFutureDrops(),
            ])

            const tokensFromDrops = drops
                .map((d) => d.tokens || [])
                .flat()
                .map((token) => ({
                    ...token,
                    link: `/token/${token.id}`,
                }))

            const tokensFromFutureDrops = futureDrops
                .map((d) => d.tokens || [])
                .flat()
                .map((token) => ({ ...token, link: null }))

            const tokens = [...tokensFromDrops, ...tokensFromFutureDrops]
            setTokens(tokens)
        } catch (e) {
            console.error('Failed to fetch collections:', e)
        }
    }, [])

    useEffect(() => {
        getColletions()
        if (id) {
            console.log('id: ', id)
            getCollectionTokens(id)
        }
    }, [getCollectionTokens, id])

    return (
        <>
            <div className={styles.container}>
                <HeaderNavigation
                    logo={isMobile ? 'red' : undefined}
                    mode={'light'}
                />

                <ContentContainer>
                    <Box mb={isMobile ? 80 : isSmLg ? 80 : 128} w={'100%'}>
                        <HeaderSection token={token} />
                        <Box
                            w={'100%'}
                            h={1}
                            background={'#D8D8D8'}
                            mt={64}
                            mb={64}
                        />
                        <CuratorialSection token={token} />
                        {/*  <ActivitySection /> */}
                        <Collection tokens={tokens} isArtwork />
                        <Box
                            w={'100%'}
                            h={1}
                            background={'#D8D8D8'}
                            mt={isMobile ? 80 : 0}
                        />
                        <CuratorsSelection
                            tokens={collectionTokens}
                            interactiveWork={null}
                            isArtwork
                        />
                    </Box>
                </ContentContainer>

                <Footer mode={isMobile ? 'dark' : 'light'} />
            </div>
        </>
    )
}
export default observer(TokenPageComponentItem)

export async function getTokenServerSideProps(context: {
    params: { id: string }
}) {
    const { id } = context.params

    try {
        // const { data: token } = await axios.post(
        //     `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/token`,
        //     { id: parseInt(context.params.id) },
        // )
        const { data: token } = await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/tokens/${parseInt(context.params.id)}`,
            // { id: parseInt(context.params.id) },
        )

        return {
            props: {
                id,
                initialToken: token,
            },
        }
    } catch (error) {
        console.error('Error fetching token:', error)

        return {
            props: {
                id,
                initialToken: null,
            },
        }
    }
}
