import React from 'react'
import { getNews, getNewsById, News } from '@/api/news'
import { NewsItemComponent } from '@/pages/news/components/NewsItemComponent/NewsItemComponent'
import { convertMetadatableObjectToOpengraphItems } from '@/utils/metadata'
import { getCuratorsSelectionTokens, Token } from '@/api/drops'
import { getToken } from '@/api/main'

interface IProps {
    news: News[]
    newsItem: News
    curatorsSelectionTokens: { tokens: Token[]; interactive: Token }
    interactiveTokens: { [key: string]: Token }
}

function NewsItem({
    news,
    newsItem,
    curatorsSelectionTokens,
    interactiveTokens,
}: IProps) {
    return (
        <NewsItemComponent
            news={news}
            newsItem={newsItem}
            curatorsSelectionTokens={curatorsSelectionTokens}
            interactiveTokens={interactiveTokens}
        />
    )
}

export default NewsItem

// This gets called on every request
export async function getServerSideProps(context: { params: { id: string } }) {
    try {
        const news = await getNews()
        const newsItem = await getNewsById(Number(context.params.id))

        const openGraphData = convertMetadatableObjectToOpengraphItems(newsItem)

        const [curatorsSelectionTokens] = await Promise.all([
            getCuratorsSelectionTokens(),
        ])

        const interactiveBlocks =
            newsItem.text.match(
                /<div class="interactive-block".*?>(.*?)<\/div>/g,
            ) || []

        const interactiveTokens: { [key: string]: Token } = {}
        for (const block of interactiveBlocks) {
            const match = block.match(/>(\d+)</)
            if (match) {
                const id = match[1]
                try {
                    const tokenData = await getToken(parseInt(id))
                    interactiveTokens[id] = tokenData
                } catch (error) {
                    console.error(`Error fetching token with id ${id}:`, error)
                }
            }
        }

        return {
            props: {
                news,
                newsItem,
                openGraphData,
                curatorsSelectionTokens: {
                    tokens: curatorsSelectionTokens.tokens,
                    interactive: curatorsSelectionTokens.interactive || null,
                },
                interactiveTokens,
            },
        }
    } catch (error) {
        console.error('Error fetching data:', error)

        return {
            props: {
                news: null,
                newsItem: null,
                openGraphData: null,
                curatorsSelectionTokens: null,
                interactiveTokens: null,
                error: 'Failed to fetch data',
            },
        }
    }
}
