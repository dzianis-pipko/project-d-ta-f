import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './NewsSection.module.scss'
import { News } from '@/api/news'
import React, { useEffect } from 'react'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import { useRouter } from 'next/router'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { useTranslation } from 'react-i18next'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import Link from 'next/link'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import Image from 'next/image'
import moment from 'moment'

interface IProps {
    news: News[]
}

export const NewsSection = ({ news }: IProps) => {
    const { push } = useRouter()
    const newsSorted = news // news.sort((a, b) => b.id - a.id)
    const mainArticle = newsSorted.find((news) => news.id) || newsSorted[0]
    const { translate } = useTranslate()
    const { i18n } = useTranslation()
    const [loaded, setLoaded] = React.useState(false)
    const { isMobile } = useBreakpoints()

    useEffect(() => {
        setLoaded(true)
    }, [])

    const openMainArticle = () => {
        void push(getLinkWithSlug(`/news/${mainArticle.id}`, mainArticle))
    }

    const renderTags = (tags: News['news_item_tags']) => {
        return tags.length > 0
            ? tags.map((tag, index) => {
                  return (
                      <span key={index}>
                          {index > 0 ? ', ' : ''}
                          {i18n.language ? tag[i18n.language] : tag.en}
                      </span>
                  )
              })
            : null
    }

    const renderNewsItem = (newsItem: News) => {
        const openNews = () => {
            void push(getLinkWithSlug(`/news/${newsItem.id}`, newsItem))
        }
        return (
            <div
                onClick={openNews}
                key={newsItem.id}
                className={styles.newsItem}
            >
                <div className={styles.content}>
                    {newsItem.news_item_tags?.length > 0 && (
                        <div className={styles.tags}>
                            {renderTags(newsItem.news_item_tags)}
                        </div>
                    )}
                    <Link
                        href={`/news/${newsItem.id}/${newsItem.slug}`}
                        className={styles.title}
                    >
                        {translate(newsItem, 'title')}
                    </Link>
                    <div className={styles.date}>
                        {moment(newsItem.start_at).format('MMMM D, YYYY')}
                    </div>
                </div>
                {newsItem.cover_image && loaded && (
                    <Image
                        onClick={openNews}
                        src={newsItem.cover_image}
                        alt={'newsItem item preview image'}
                        width={93}
                        height={93}
                        objectFit="contain"
                    />
                )}
            </div>
        )
    }

    return (
        <ContentContainer>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.title}>{'NEWS'}</span>
                    {!isMobile && (
                        <DefaultButton
                            onClick={() => {
                                push('/news')
                            }}
                            mode={'grayBlack'}
                            size={'md'}
                        >
                            {'VIEW ALL'}
                        </DefaultButton>
                    )}
                    {isMobile && (
                        <DefaultButton
                            onClick={() => {
                                push('/news')
                            }}
                            mode={'grayBlack'}
                            size={'md'}
                            className={styles.button}
                        >
                            {'View All'}
                        </DefaultButton>
                    )}
                </div>

                <div className={styles.content}>
                    <div className={styles.left}>
                        <div onClick={openMainArticle} className={styles.frame}>
                            {loaded && (
                                <Image
                                    className={styles.image}
                                    src={mainArticle.cover_image}
                                    alt={'news item preview image'}
                                    width={620}
                                    height={392}
                                    objectFit="contain"
                                />
                            )}
                        </div>
                        <Link
                            href={getLinkWithSlug(
                                `/news/${mainArticle.id}`,
                                mainArticle,
                            )}
                            className={styles.title}
                        >
                            {translate(mainArticle, 'title')}
                        </Link>

                        <div
                            className={styles.text}
                            dangerouslySetInnerHTML={{
                                __html: translate(
                                    {
                                        text: mainArticle.text.split('\n')[0],
                                    },
                                    'text',
                                ),
                            }}
                        />
                        <div className={styles.date}>
                            {moment(mainArticle.start_at).format(
                                'MMMM D, YYYY',
                            )}
                        </div>
                    </div>
                    <div className={styles.right}>
                        {newsSorted
                            .filter((n) => n.id !== mainArticle.id)
                            .slice(0, 5)
                            .map(renderNewsItem)}
                    </div>
                </div>
            </div>
        </ContentContainer>
    )
}
