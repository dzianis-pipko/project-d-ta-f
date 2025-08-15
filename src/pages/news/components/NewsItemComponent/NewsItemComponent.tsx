import { useTranslate } from '@/utils/hooks/useTranslate'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Box, Flex, IconButton } from '@chakra-ui/react'
import styles from './NewsItem.module.scss'
import { ArtistLink, ShareIcon } from '@/assets'
import { Footer } from '@/components/Footer/Footer'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { News } from '@/api/news'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import Script from 'next/script'
import { SubscribeSection } from '@/components/MainPageComponents/SubscribeSection/SubscribeSection'
import Link from 'next/link'
import { Token } from '@/api/drops'
import { InteractiveBlock } from '@/components/InteractiveBlock/InteractiveBlock'
import { RelatedArticles } from '../RelatedArticles/RelatedArticles'
import Tooltip from '@/pages/events/components/tooltip/Tooltip'
import { useRouter } from 'next/router'
import moment from 'moment'
import './NewsItem.scss'

interface IProps {
    news: News[]
    newsItem: News
    curatorsSelectionTokens: { tokens: Token[]; interactive: Token }
    interactiveTokens: { [key: string]: Token }
}

export const NewsItemComponent = ({
    newsItem,
    interactiveTokens = {},
}: IProps) => {
    const { isMobile, isSmLg } = useBreakpoints()
    // const { t } = useTranslation()
    const { translate } = useTranslate()
    const { asPath } = useRouter()
    const origin =
        typeof window !== 'undefined' && window.location.origin
            ? window.location.origin
            : ''
    const URL = `${origin}${asPath}`

    const tags =
        newsItem &&
        newsItem.news_item_tags &&
        newsItem.news_item_tags
            .map((tag) => translate({ name: tag.en }, 'name'))
            .join(' ')

    const socialLinks = {
        facebook: `https://www.facebook.com/sharer.php?u=taex.com/${asPath}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent('Check this out!')}&url=${URL}`,
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent('Check this out!')}&body=${URL}`,
    }

    /*  const interactiveWork = curatorsSelectionTokens.interactive
  const tokens = curatorsSelectionTokens.tokens */

    const [tooltipVisible, setTooltipVisible] = useState(false)
    const topTooltipRef = useRef<HTMLDivElement>(null)
    const bottomTooltipRef = useRef<HTMLDivElement>(null)

    const handleShowTooltip = () => {
        setTooltipVisible(!tooltipVisible)
    }

    const [parsedContent, setParsedContent] = useState<React.ReactNode[]>([])

    const parseContent = useCallback(() => {
        if (typeof window === 'undefined') return

        console.log('Parsing content for news item:', newsItem.id)
        const parser = new DOMParser()
        const doc = parser.parseFromString(newsItem.text, 'text/html')
        const elements = Array.from(doc.body.childNodes)

        const content = elements.map((element, index) => {
            if (
                element.nodeType === Node.ELEMENT_NODE &&
                (element as Element).classList.contains('interactive-block')
            ) {
                const interactiveBlockContent =
                    (element as Element).textContent || ''
                console.log(
                    'Found interactive block with content:',
                    interactiveBlockContent,
                )

                const id = interactiveBlockContent.trim()

                if (id && interactiveTokens[id]) {
                    console.log(`Using pre-fetched token data for ID ${id}`)
                    return (
                        <InteractiveBlock
                            key={index}
                            tokens={[interactiveTokens[id]]}
                            interactiveWork={interactiveTokens[id]}
                        />
                    )
                } else {
                    console.log(
                        'Found interactive block without valid ID or token data, skipping',
                    )
                    return null
                }
            }

            return (
                <div
                    key={index}
                    dangerouslySetInnerHTML={{
                        __html:
                            element.nodeType === Node.ELEMENT_NODE
                                ? (element as Element).outerHTML
                                : element.textContent || '',
                    }}
                />
            )
        })

        const filteredContent = content.filter(Boolean)
        console.log(`Parsed ${filteredContent.length} content elements`)
        setParsedContent(filteredContent)
    }, [newsItem.id, newsItem.text, interactiveTokens])

    useEffect(() => {
        parseContent()
    }, [parseContent])

    // read more section

    const [parsedContentReadMore, setParsedContentReadMore] = useState<
        React.ReactNode[]
    >([])

    const parseContentReadMore = useCallback(() => {
        if (typeof window === 'undefined') return

        console.log('Parsing content for news item:', newsItem.id)
        const parser = new DOMParser()
        const doc = parser.parseFromString(newsItem.read_more, 'text/html')
        const elements = Array.from(doc.body.childNodes)

        const content = elements.map((element, index) => {
            if (
                element.nodeType === Node.ELEMENT_NODE &&
                (element as Element).classList.contains('interactive-block')
            ) {
                const interactiveBlockContent =
                    (element as Element).textContent || ''
                console.log(
                    'Found interactive block with content:',
                    interactiveBlockContent,
                )

                const id = interactiveBlockContent.trim()

                if (id && interactiveTokens[id]) {
                    console.log(`Using pre-fetched token data for ID ${id}`)
                    return (
                        <InteractiveBlock
                            key={index}
                            tokens={[interactiveTokens[id]]}
                            interactiveWork={interactiveTokens[id]}
                        />
                    )
                } else {
                    console.log(
                        'Found interactive block without valid ID or token data, skipping',
                    )
                    return null
                }
            }

            return (
                <div
                    key={index}
                    dangerouslySetInnerHTML={{
                        __html:
                            element.nodeType === Node.ELEMENT_NODE
                                ? (element as Element).outerHTML
                                : element.textContent || '',
                    }}
                />
            )
        })

        const filteredContent = content.filter(Boolean)
        console.log(`Parsed ${filteredContent.length} content elements`)
        setParsedContentReadMore(filteredContent)
    }, [newsItem.id, newsItem.read_more, interactiveTokens])

    useEffect(() => {
        parseContentReadMore()
    }, [parseContentReadMore])

    return (
        <>
            <HeaderNavigation mode={'light'} />

            {/* code highlighting in news */}
            <Script src="/prism.js"></Script>

            <ContentContainer>
                <Flex
                    flexDir={'column'}
                    w={'100%'}
                    mt={isMobile ? 40 : isSmLg ? 80 : 80} // replace isMobile ? 80 ...
                >
                    <Flex flexDir={'column'} gap={isMobile ? 32 : 64}>
                        <Flex flexDir={'column'} gap={32}>
                            <Flex
                                flexDir={'row'}
                                alignItems={'flex-start'}
                                justifyContent={'space-between'}
                                w={'100%'}
                            >
                                <span className={styles.tags}>{tags}</span>
                                <Flex
                                    flexDir={'row'}
                                    alignItems={'center'}
                                    gap={16}
                                    ref={topTooltipRef}
                                    onClick={handleShowTooltip}
                                    className={styles.shareArticleWrap}
                                >
                                    <ShareIcon />
                                    <span className={styles.shareArticle}>
                                        Share this article
                                    </span>
                                </Flex>
                            </Flex>
                            <Flex flexDir={'column'} gap={16}>
                                <h1 className={styles.title}>
                                    {newsItem && newsItem.title}
                                </h1>
                                {newsItem && newsItem.subtitle && (
                                    <p className={styles.description}>
                                        {newsItem.subtitle}
                                    </p>
                                )}
                            </Flex>
                        </Flex>
                        {/* banner */}
                        <Flex flexDir={'column'} gap={8}>
                            <div className={styles.articleBannerWrap}>
                                {newsItem && newsItem.cover_image && (
                                    <img
                                        src={newsItem.cover_image}
                                        alt={newsItem.title}
                                        className={styles.articleBanner}
                                    />
                                )}
                            </div>

                            <span className={styles.caption}>
                                {newsItem && newsItem.cover_subtitle}
                            </span>
                        </Flex>
                    </Flex>
                    {/* content ======== */}
                    <Flex
                        flexDir={'column'}
                        alignItems={'center'}
                        // gap={isMobile ? 24 : 64}
                        gap={isMobile ? 0 : 0}
                        pt={isMobile ? 32 : 64}
                        className={styles.contentContainer}
                        // background={'yellow'}
                    >
                        {/* date === */}
                        <Flex
                            width={isMobile ? '100%' : 704}
                            maxWidth={isMobile ? '100%' : 704}
                            pb={16}
                            mb={isMobile ? 8 : 0}
                            borderBottom={'1px solid #D8D8D8'}
                        >
                            <div className={styles.dateWrap}>
                                <span>
                                    {moment(
                                        newsItem && newsItem.start_at,
                                    ).format('MMMM D, YYYY')}
                                </span>
                                <span>{'•'}</span>
                                <span>{newsItem && newsItem.author}</span>
                            </div>
                        </Flex>
                        <div className={styles.content}>{parsedContent}</div>
                        {/* contentInteractive === */}
                        {/* <Flex width={'100%'} mb={isMobile ? 24 : 64}>
              <InteractiveBlock
                tokens={curatorsSelectionTokens.tokens}
                interactiveWork={curatorsSelectionTokens.interactive}
              />
            </Flex> */}

                        {/* contentPressContact === */}
                        <Flex
                            flexDir={isMobile ? 'column' : 'row'}
                            gap={isMobile ? 32 : 0}
                            alignItems={isMobile ? 'flex-start' : 'center'}
                            justifyContent={'space-between'}
                            maxWidth={isMobile ? '100%' : 704}
                            width={'100%'}
                            mb={isMobile ? 24 : 64}
                            mt={isMobile ? 32 : 64}
                        >
                            <Flex
                                flexDir={'row'}
                                gap={16}
                                alignItems={'center'}
                            >
                                <span className={styles.tags}>
                                    PRESS CONTACT:{' '}
                                </span>
                                <Link
                                    href={'mailto:pr@taex.com'}
                                    className={styles.email}
                                >
                                    pr@taex.com
                                </Link>
                            </Flex>

                            <div>
                                <Flex
                                    flexDir={'row'}
                                    alignItems={'center'}
                                    gap={16}
                                    ref={bottomTooltipRef}
                                    onClick={handleShowTooltip}
                                    className={styles.shareArticleWrap}
                                >
                                    <ShareIcon />
                                    <span className={styles.shareArticle}>
                                        Share this article
                                    </span>
                                </Flex>
                            </div>
                        </Flex>
                        {/* contentDecor === */}
                        <Box
                            width={'100%'}
                            h={1}
                            background={'#D8D8D8'}
                            mb={isMobile ? 24 : 64}
                        />
                        {/* contentReadMore === */}
                        {newsItem.read_more && (
                            <Flex
                                maxWidth={isMobile ? '100%' : 704}
                                width={isMobile ? '100%' : 704}
                                flexDir={'column'}
                                alignItems={'flex-start'}
                            >
                                <h4 className={styles.contentReadMoreTitle}>
                                    READ MORE
                                </h4>
                                {/*  */}
                                <div className={styles.contentReadMore}>
                                    {parsedContentReadMore}
                                </div>
                                {/*  */}
                                {/* <Flex flexDir={'column'} gap={8}>
                  <p className={styles.contentReadMoreInfo}>
                    Austin, J. L. 1975. How to do things with words.
                  </p>
                  <p className={styles.contentReadMoreInfo}>
                    Cambridge, MA: Harvard University Press.
                  </p>
                  <p className={styles.contentReadMoreInfo}>
                    Benveniste, Emile. 1974. Problèmes de linguistique générale,
                    2. Paris: Gallimard.
                  </p>
                  <p className={styles.contentReadMoreInfo}>
                    Derrida, Jacques. 1973. Speech and Phenomenon.
                  </p>
                  <p className={styles.contentReadMoreInfo}>
                    Translated by David B. Allison and Leonard Lawlor.
                  </p>
                  <p className={styles.contentReadMoreInfo}>
                    Evanston, IL: Northwestern University Press.
                  </p>
                  <p className={styles.contentReadMoreInfo}>
                    Evstropov, Maxim. 2020. Khudozhesvenny journal.
                  </p>
                  <p className={styles.contentReadMoreInfo}>
                    {`--. 2022. "Mobile crematoriums and necropolitics of Putinism." Facebook, February 26.`}
                  </p>
                  <Link
                    className={styles.contentReadMoreInfoLink}
                    href={'https://www.facebook.com/max.stropov/posts/pfbid0238'}
                  >
                    https://www.facebook.com/max.stropov/posts/pfbid0238
                  </Link>
                </Flex> */}
                            </Flex>
                        )}
                        {/*  */}
                    </Flex>
                    {/* //content ======== */}
                </Flex>
            </ContentContainer>
            {newsItem.related_articles && (
                <RelatedArticles
                    relatedArticlesNews={newsItem.related_articles}
                />
            )}

            <SubscribeSection />
            <Footer mode={'light'} />
            <Tooltip
                targetRefs={[topTooltipRef, bottomTooltipRef]}
                visible={tooltipVisible}
                setVisible={setTooltipVisible}
            >
                <ul className={styles.tooltip}>
                    <li>
                        <Link
                            href={socialLinks.facebook}
                            target="_blank"
                            onClick={() => setTooltipVisible(false)}
                        >
                            <IconButton
                                aria-label="Share on Facebook"
                                size="lg"
                                mr={2}
                                icon={<ArtistLink />}
                            />
                            Facebook
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={socialLinks.twitter}
                            target="_blank"
                            onClick={() => setTooltipVisible(false)}
                        >
                            <IconButton
                                aria-label="Share on Twitter"
                                size="lg"
                                mr={2}
                                icon={<ArtistLink />}
                            />
                            X
                        </Link>
                    </li>
                    <li>
                        <Link
                            href={socialLinks.gmail}
                            target="_blank"
                            onClick={() => setTooltipVisible(false)}
                        >
                            <IconButton
                                aria-label="Share via Gmail"
                                size="lg"
                                mr={2}
                                icon={<ArtistLink />}
                            />
                            Gmail
                        </Link>
                    </li>
                </ul>
            </Tooltip>
        </>
    )
}
