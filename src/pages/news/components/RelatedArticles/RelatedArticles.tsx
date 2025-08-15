import React from 'react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Flex, Grid } from '@chakra-ui/react'
import styles from './RelatedArticles.module.scss'
import Link from 'next/link'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
// import RelatedArticlesOne from '@/assets/article/related-articles-one.jpg'
// import RelatedArticlesTwo from '@/assets/article/related-articles-two.jpg'
// import RelatedArticlesThree from '@/assets/article/related-articles-three.jpg'
import Image from 'next/image'
import { News } from '@/api/news'
import { dateFormat } from '@/utils/dateFormat'

// const relatedArticles = [
//   {
//     id: 1,
//     image: RelatedArticlesOne.src,
//     tags: 'Press',
//     title: 'Multimodality: The Audiovisual Avant-garde',
//     desc: 'Exhibition and performance by Massimo Magee at London Digital Art Week',
//     date: 'May 3, 2024',
//     slug: '',
//   },
//   {
//     id: 2,
//     image: RelatedArticlesTwo.src,
//     tags: 'Press Release',
//     title: 'Continuum by Krista Kim at London Digital Art Week',
//     desc: 'Exhibition and performance by Massimo Magee at London Digital Art Week',
//     date: 'May 3, 2024',
//     slug: '',
//   },
//   {
//     id: 3,
//     image: RelatedArticlesThree.src,
//     tags: 'INTERVIEWS',
//     title: `How it Went: Opening of Scoletta dell’Arte: Digital Reform Exhibition in Venice`,
//     desc: 'Exhibition and performance by Massimo Magee at London Digital Art Week',
//     date: 'May 3, 2024',
//     slug: '',
//   },
// ]

interface IRelatedArticles {
    relatedArticlesNews?: News[]
}

export const RelatedArticles = ({ relatedArticlesNews }: IRelatedArticles) => {
    const { isMobile } = useBreakpoints()
    return (
        <Flex mt={isMobile ? 80 : 128} mb={isMobile ? 80 : 0}>
            <ContentContainer>
                <Flex w={'100%'} flexDir={'column'} gap={32}>
                    <Flex>
                        <h2 className={styles.relatedArticlesTitle}>
                            related articles
                        </h2>
                    </Flex>
                    <Grid
                        width={'100%'}
                        gridTemplateColumns={'1fr 1fr 1fr 1fr 1fr 1fr'}
                        gap={'64px'}
                        rowGap={'64px'}
                    >
                        {relatedArticlesNews?.map((newsItem, index) => (
                            <Link
                                key={index}
                                className={styles.slide}
                                href={getLinkWithSlug(
                                    `/news/${newsItem.id}`,
                                    newsItem,
                                )}
                            >
                                <div className={styles.slideContent}>
                                    <div className={styles.imgContainer}>
                                        <Image
                                            alt={'article image'}
                                            src={newsItem.cover_image}
                                            width={416}
                                            height={248}
                                        />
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
                                            <span className={styles.preTitle}>
                                                {newsItem.news_item_tags
                                                    .map((item) => item.en)
                                                    .join(' ')}
                                            </span>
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
                                                    {newsItem.text}
                                                </p>
                                            </Flex>
                                        </Flex>
                                        <span className={styles.date}>
                                            {dateFormat(newsItem.start_at)} May
                                            3, 2024
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </Grid>
                </Flex>
            </ContentContainer>
        </Flex>
    )
}
