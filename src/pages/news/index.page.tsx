import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import { Box, Flex, Grid } from '@chakra-ui/react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import React, { useMemo, useState } from 'react'
import styles from './News.module.scss'
import { getNews } from '@/api/news'
import type { News } from '@/api/news'
import { useTranslation } from 'react-i18next'
import { NewsTabsSelector } from '@/pages/news/components/NewsTabsSelector/NewsTabsSelector'
import { useTranslate } from '@/utils/hooks/useTranslate'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import uniq from 'lodash.uniq'
import Link from 'next/link'
import { SubscribeSection } from '@/components/MainPageComponents/SubscribeSection/SubscribeSection'
import { motion } from 'framer-motion'
import { ArrowDown } from '@/assets'
import moment from 'moment'

interface IProps {
    news: News[]
}

function News({ news }: IProps) {
    const { isSmLg, isMobile } = useBreakpoints()
    const { t } = useTranslation()
    const [tab, setTab] = useState(0)
    const breakpointsCount = isMobile ? 12 : isSmLg ? 9 : 12
    const [visibleCount, setVisibleCount] = useState(breakpointsCount)
    const [expanded, setExpanded] = useState(false)
    const { translate } = useTranslate()

    const tabs = useMemo(() => {
        return uniq([
            t('pages.news.allButton'),
            ...news
                .map(
                    (i) =>
                        i.news_item_tags &&
                        i.news_item_tags.map((t) =>
                            translate(
                                {
                                    name: t.en,
                                },
                                'name',
                            ),
                        ),
                )
                .flat(),
        ])
    }, [news, t, translate])

    const filteredNews = useMemo(() => {
        if (tab === 0) {
            return news
        }

        return news.filter((item) =>
            item.news_item_tags
                .map((t) => t.en)
                .flat()
                .includes(tabs[tab]),
        )
    }, [tab, news, tabs])

    const visibleNews = filteredNews.slice(0, visibleCount)

    const handleShowMore = () => {
        setVisibleCount((prev) =>
            Math.min(
                prev +
                    (isMobile
                        ? breakpointsCount
                        : isSmLg
                          ? breakpointsCount - 1
                          : breakpointsCount),
                filteredNews.length,
            ),
        )
        if (visibleCount + breakpointsCount >= filteredNews.length) {
            setExpanded(true)
        }
    }

    const handleShowLess = () => {
        setVisibleCount(breakpointsCount)
        setExpanded(false)
    }

    return (
        <>
            <HeaderNavigation mode={'light'} />

            <Box
                pt={isSmLg ? 80 : '80px'}
                width={'100%'}
                pb={isSmLg ? 80 : '80px'}
            >
                <ContentContainer>
                    <Flex width={'100%'}>
                        <h1 className={styles.title}>
                            {t('pages.news.title')}
                        </h1>
                    </Flex>
                </ContentContainer>
            </Box>
            <Box className={styles.tabs}>
                <NewsTabsSelector setTab={setTab} tab={tab} tabs={tabs} />
            </Box>
            <ContentContainer>
                <Box w={'100%'} h={32} borderBottom={'1px solid #D8D8D8'} />
            </ContentContainer>

            <ContentContainer>
                <Flex flexDir={'column'} w={'100%'}>
                    <Grid
                        mt={'64px'}
                        mb={'64px'}
                        width={'100%'}
                        gridTemplateColumns={'1fr 1fr 1fr 1fr 1fr 1fr'}
                        gap={'64px'}
                        rowGap={'64px'}
                        w={'100%'}
                    >
                        {visibleNews.map((newsItem) => (
                            <Link
                                key={newsItem.id}
                                className={styles.slide}
                                href={`/news/${newsItem.id}/${newsItem.slug}`}
                            >
                                <motion.div
                                    className={styles.slideContent}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className={styles.imgContainer}>
                                        {newsItem.cover_image && (
                                            <img
                                                alt={newsItem.title}
                                                src={newsItem.cover_image}
                                            />
                                        )}
                                        <div className={styles.filter} />
                                    </div>

                                    <div className={styles.slideContentText}>
                                        <Flex
                                            className={
                                                styles.slideContentTextBoxOne
                                            }
                                            flexDir={'column'}
                                            gap={8}
                                        >
                                            {newsItem.news_item_tags && (
                                                <span
                                                    className={styles.preTitle}
                                                >
                                                    {newsItem.news_item_tags
                                                        .map((tag) => tag.en)
                                                        .join(' ')}
                                                </span>
                                            )}
                                            <Flex
                                                className={
                                                    styles.slideContentTextBoxTwo
                                                }
                                                flexDir={'column'}
                                                gap={8}
                                            >
                                                <h3 className={styles.title}>
                                                    {newsItem.title}
                                                </h3>
                                                <p className={styles.desc}>
                                                    {newsItem.subtitle}
                                                </p>
                                                <p
                                                    className={
                                                        styles.descDetail
                                                    }
                                                >
                                                    {newsItem.text
                                                        .replace(/<[^>]*>/g, '')
                                                        .replace(
                                                            /&nbsp;/g,
                                                            ' ',
                                                        )}
                                                </p>
                                            </Flex>
                                        </Flex>
                                        <span className={styles.date}>
                                            {moment(newsItem.start_at).format(
                                                'MMMM D, YYYY',
                                            )}
                                        </span>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </Grid>

                    <Flex justifyContent="center" mt="20px">
                        {filteredNews.length > breakpointsCount && (
                            <Flex justifyContent="center" mt="20px">
                                <button
                                    className={styles.showMoreBtn}
                                    onClick={
                                        expanded
                                            ? handleShowLess
                                            : handleShowMore
                                    }
                                >
                                    <span>
                                        {expanded ? 'Show Less' : 'Show More'}
                                    </span>
                                    <div
                                        style={{
                                            width: '24px',
                                            height: '24px',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            transform: expanded
                                                ? 'rotate(180deg)'
                                                : 'rotate(0deg)',
                                            transition: 'transform 0.3s ease',
                                        }}
                                    >
                                        <ArrowDown />
                                    </div>
                                </button>
                            </Flex>
                        )}
                    </Flex>
                </Flex>
            </ContentContainer>

            <SubscribeSection />
            <Footer mode={'light'} />
        </>
    )
}

export default News

// This gets called on every request
export async function getServerSideProps() {
    try {
        const news = (await getNews()) || []
        const mainArticle = news.find((item) => item.is_main_article)
        const newsWithoutMain = news.filter((item) => !item.is_main_article)
        const sortedNews = mainArticle
            ? [mainArticle, ...newsWithoutMain]
            : news

        return {
            props: {
                news: sortedNews,
            },
        }
    } catch (error) {
        console.error('Error fetching news:', error)
        return {
            props: {
                news: [],
            },
        }
    }
}
