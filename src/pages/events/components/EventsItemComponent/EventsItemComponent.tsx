import { useTranslate } from '@/utils/hooks/useTranslate'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Box, Flex, Grid, IconButton } from '@chakra-ui/react'
import styles from './EventsItemComponent.module.scss'
import {
    ArrowDown,
    ArtistLink,
    CalendarIcon,
    GridIcon,
    ListIcon,
    ShareLinkIcon,
} from '@/assets'
import { Footer } from '@/components/Footer/Footer'
import React, { useMemo, useRef, useState } from 'react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import Script from 'next/script'
import { SubscribeSection } from '@/components/MainPageComponents/SubscribeSection/SubscribeSection'
import Link from 'next/link'
import { RelatedArticles } from '@/pages/news/components/RelatedArticles/RelatedArticles'
import { InfoItem } from '../InfoItem/InfoItem'
import { TeamCard } from '../TeamCard/TeamCard'
import Tooltip from '../tooltip/Tooltip'
import { useRouter } from 'next/router'
import { IEvent } from '@/api/events'
import {
    formatDateRange,
    formatDateRangeYears,
    formatSchedule,
} from '@/utils/dateFormat'
import { CollectionToken } from '@/components/MainPageComponents/CollectionToken/CollectionToken'

interface IProps {
    eventItem: IEvent
}

export const EventsItemComponent = ({ eventItem }: IProps) => {
    const { isMobile, isSmLg } = useBreakpoints()
    // const { t } = useTranslation()
    const { translate } = useTranslate()
    // const { push, asPath } = useRouter()
    const [isGridActive, setIsGridActive] = useState(true)
    const [visibleCount, setVisibleCount] = useState(isSmLg ? 3 : 4)

    const tokensToRender = eventItem?.tokens || []
    // const origin =
    // 	typeof window !== 'undefined' && window.location.origin
    // 		? window.location.origin
    // 		: ''
    // const URL = `${origin}${asPath}`

    const tags =
        eventItem?.tags &&
        eventItem?.tags
            .map((tag) => translate({ name: tag?.en }, 'name'))
            .join(' ')

    // const shareUrlOnFacebook = `https://www.facebook.com/sharer/sharer.php?u=${URL}`
    // const shareUrlOnTwitter = `https://twitter.com/intent/tweet?url=${URL}`
    // const copyUrl = () => {
    // 	void navigator.clipboard.writeText(URL)
    // }

    const items = useMemo(() => {
        return tokensToRender.slice(0, visibleCount).map((token) => {
            return (
                <CollectionToken
                    key={token.id}
                    token={token}
                    containerMod={true}
                />
            )
        })
    }, [tokensToRender, visibleCount])

    const increment = isSmLg ? 3 : 4

    const showMore = () => {
        setVisibleCount((prevCount) => prevCount + increment)
    }

    let grid = '1fr 1fr 1fr 1fr'
    if (isSmLg) {
        grid = '1fr 1fr 1fr'
    }
    if (isMobile) {
        if (isGridActive) {
            grid = '1fr 1fr'
        } else {
            grid = '1fr'
        }
    }

    const origin =
        typeof window !== 'undefined' && window.location.origin
            ? window.location.origin
            : ''

    const { asPath } = useRouter()
    const URL = `${origin}${asPath}`

    const socialLinks = {
        facebook: `https://www.facebook.com/sharer.php?u=taex.com/${asPath}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            'Check this out!',
        )}&url=${URL}`,
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(
            'Check this out!',
        )}&body=${URL}`,
    }

    const [tooltipVisible, setTooltipVisible] = useState(false)
    const tooltipRef = useRef<HTMLDivElement>(null)

    const handleShowTooltip = () => {
        setTimeout(() => {
            setTooltipVisible(!tooltipVisible)
        }, 200)
    }

    const eventTitle = 'Digital Reform'
    const eventDetails =
        'On April 18th, TAEX welcomed guests and friends in Venice...'
    const eventLocation = 'Venice, Italy'
    const startDateTime = '20240419T100000Z'
    const endDateTime = '20240915T180000Z'

    const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
        eventTitle,
    )}&dates=${startDateTime}/${endDateTime}&details=${encodeURIComponent(
        eventDetails,
    )}&location=${encodeURIComponent(eventLocation)}`

    const downloadIcsFile = () => {
        const element = document.createElement('a')
        element.download = 'event.ics'
        document.body.appendChild(element)
        element.click()
        document.body.removeChild(element)
    }

    const dateRangeYears = formatDateRangeYears(
        eventItem?.date_from,
        eventItem?.date_to,
    )
    const dateRange = formatDateRange(eventItem?.date_from, eventItem?.date_to)
    const schedule = formatSchedule(
        eventItem?.date_from,
        eventItem?.date_to,
        eventItem?.days_off,
    )

    const dateRangeAndShedule = `${dateRange} ${schedule}`
    const teamMembers = [
        ...(eventItem?.artists || []),
        ...(eventItem?.curators || []),
        ...(eventItem?.event_additional_members || []),
    ]

    return (
        <>
            <HeaderNavigation mode={'light'} />

            {/* code highlighting in news */}
            <Script src="/prism.js"></Script>

            <ContentContainer>
                <Flex flexDir={'column'} gap={64} w={'100%'} mt={128}>
                    <Flex flexDir={'column'} gap={isMobile ? 32 : 64}>
                        <Flex flexDir={'column'} gap={32}>
                            <Flex
                                flexDir={'row'}
                                alignItems={'flex-start'}
                                justifyContent={'space-between'}
                                w={'100%'}
                            >
                                <span className={styles.tags}>{tags}</span>
                                {/* <span className={styles.tags}>EVENT</span> */}
                                <Flex flexDir={'row'} gap={32}>
                                    {!isMobile && (
                                        <Flex
                                            flexDir={'row'}
                                            alignItems={'center'}
                                            gap={16}
                                        >
                                            <CalendarIcon />
                                            <span
                                                className={styles.shareCalendar}
                                                onClick={downloadIcsFile}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <a
                                                    href={googleCalendarUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    Add to Google Calendar
                                                </a>
                                            </span>
                                        </Flex>
                                    )}
                                    <Flex
                                        flexDir={'row'}
                                        alignItems={'center'}
                                        gap={16}
                                        onClick={handleShowTooltip}
                                        ref={tooltipRef}
                                        cursor={'pointer'}
                                    >
                                        <ShareLinkIcon />
                                        <span className={styles.shareEvent}>
                                            Share
                                        </span>
                                    </Flex>
                                </Flex>
                            </Flex>
                            <Flex flexDir={'column'} gap={16}>
                                {/* <h1 className={styles.title}>{translate(newsItem, 'name')}</h1> */}
                                <h1 className={styles.title}>
                                    {eventItem?.title}
                                </h1>
                                <Flex flexDir={isMobile ? 'column' : 'row'}>
                                    {/* {translate(newsItem, 'subTitle') && (
										<p className={styles.description}>
											{translate(newsItem, 'subTitle')}
										</p>
									)} */}
                                    <p className={styles.descriptionEvent}>
                                        {dateRangeYears}
                                    </p>
                                    <p className={styles.descriptionEvent}>
                                        {eventItem?.city}, {eventItem?.location}
                                    </p>
                                </Flex>
                            </Flex>
                            {isMobile && (
                                <Link href={'#'}>
                                    <Flex
                                        flexDir={'row'}
                                        alignItems={'center'}
                                        gap={16}
                                    >
                                        <CalendarIcon />
                                        <span className={styles.shareCalendar}>
                                            Add to my calendar
                                        </span>
                                    </Flex>
                                </Link>
                            )}
                        </Flex>
                        {/* banner */}
                        <Flex flexDir={'column'} gap={8}>
                            <div className={styles.eventsBannerWrap}>
                                {eventItem?.cover && (
                                    <img
                                        src={eventItem.cover}
                                        alt={translate(eventItem, 'title')}
                                        className={styles.eventsBanner}
                                    />
                                )}
                            </div>
                        </Flex>
                    </Flex>
                    {/* content ======== */}
                    <Flex
                        flexDir={isMobile ? 'column' : 'row'}
                        justifyContent={'space-between'}
                        gap={isMobile ? 64 : isSmLg ? 64 : 128}
                    >
                        {/* left column */}
                        <div
                            className={styles.content}
                            dangerouslySetInnerHTML={{
                                __html: eventItem?.text.replace(/&nbsp;/g, ''),
                            }}
                        />
                        {/* right column */}
                        <Flex
                            minWidth={isMobile ? '100%' : isSmLg ? 488 : 416}
                            flexDir={'column'}
                            gap={32}
                        >
                            {/* info */}
                            <Flex flexDir={'column'} gap={32}>
                                <InfoItem
                                    title={'LOCATION:'}
                                    info={`${eventItem?.city} ${eventItem?.location}`}
                                    isLink={true}
                                    isEmail={false}
                                />
                                <InfoItem
                                    title={'OPENING TIMES:'}
                                    info={dateRangeAndShedule}
                                    isLink={false}
                                    isEmail={false}
                                />
                                <InfoItem
                                    title={'ADMISSION:'}
                                    info={eventItem?.admission}
                                    isLink={false}
                                    isEmail={false}
                                />
                                <InfoItem
                                    title={'PRESS CONTACT:'}
                                    info={eventItem?.press_contact}
                                    isLink={true}
                                    isEmail={true}
                                />
                            </Flex>
                            {/* Team */}
                            {teamMembers.length > 0 && (
                                <Flex flexDir={'column'} gap={32}>
                                    <h4 className={styles.teamTitle}>TEAM</h4>
                                    <Flex flexDir={'column'} gap={32}>
                                        {teamMembers.map((item) => (
                                            <TeamCard
                                                key={item.id}
                                                avatar={item.avatar}
                                                name={item.name}
                                                profile={item.position}
                                                isLink={false}
                                            />
                                        ))}
                                    </Flex>
                                </Flex>
                            )}
                        </Flex>
                    </Flex>
                    {/* //content ======== */}
                </Flex>
            </ContentContainer>

            <ContentContainer>
                <Flex flexDir={'column'} gap={32} mt={128} w={'100%'}>
                    <Flex flexDir={'row'} justifyContent={'space-between'}>
                        <h3 className={styles.artworksTitle}>
                            Exhibiting ARTWORKS
                        </h3>

                        {isMobile && (
                            <Flex flexDir={'row'} gap={8} alignItems={'center'}>
                                <button
                                    onClick={() => setIsGridActive(false)}
                                    className={
                                        isGridActive
                                            ? styles.listIconNoActive
                                            : styles.listIconActive
                                    }
                                >
                                    <ListIcon />
                                </button>
                                <button
                                    onClick={() => setIsGridActive(true)}
                                    className={
                                        isGridActive
                                            ? styles.gridIconActive
                                            : styles.gridIconNoActive
                                    }
                                >
                                    <GridIcon />
                                </button>
                            </Flex>
                        )}
                    </Flex>
                    <Flex flexDir={'column'} gap={64}>
                        <Grid
                            gridTemplateColumns={grid}
                            rowGap={64}
                            columnGap={24}
                            className={
                                styles.eventCuratorsSelectionTokenCardModItem
                            }
                        >
                            {items}
                        </Grid>
                        {visibleCount < tokensToRender.length && (
                            <Flex justifyContent="center" mt="20px">
                                <button
                                    className={styles.showMoreBtn}
                                    onClick={showMore}
                                >
                                    <span>Show more</span>
                                    <ArrowDown />
                                </button>
                            </Flex>
                        )}
                        <Box w={'100%'} h={1} background={'#D8D8D8'} mt={64} />
                    </Flex>
                </Flex>
            </ContentContainer>

            <RelatedArticles relatedArticlesNews={eventItem?.news} />

            <SubscribeSection />
            <Footer mode={'light'} />
            <Tooltip
                targetRefs={[tooltipRef]}
                visible={tooltipVisible}
                setVisible={setTooltipVisible}
            >
                <ul className={styles.tooltip}>
                    <li>
                        <Link
                            href={socialLinks.facebook}
                            target="_blank"
                            onClick={handleShowTooltip}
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
                            onClick={handleShowTooltip}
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
                            onClick={handleShowTooltip}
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
