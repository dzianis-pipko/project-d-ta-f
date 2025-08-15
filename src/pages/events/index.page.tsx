import React, { useMemo, useState } from 'react'
import { Box, Flex, Grid } from '@chakra-ui/react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { NewsTabsSelector } from '@/pages/news/components/NewsTabsSelector/NewsTabsSelector'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import uniq from 'lodash.uniq'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDown } from '@/assets'
import cn from 'classnames'
import styles from './Events.module.scss'
import { useTranslation } from 'react-i18next'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { IEvent, getEvents } from '@/api/events'
import { SubscribeSection } from '@/components/MainPageComponents/SubscribeSection/SubscribeSection'
import { Footer } from '@/components/Footer/Footer'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'

interface IProps {
    events: IEvent[]
}

function Events({ events }: IProps) {
    const { isMobile, isSmLg } = useBreakpoints()
    const { t } = useTranslation()
    const [tab, setTab] = useState(0)
    const breakpointsCount = isMobile ? 10 : isSmLg ? 9 : 10
    const [visibleCount, setVisibleCount] = useState(breakpointsCount)
    const { translate } = useTranslate()
    const [expanded, setExpanded] = useState(false)

    const tabs = useMemo(() => {
        return uniq([
            t('pages.news.allButton'),
            ...events
                .map((i) =>
                    i.tags?.map((t) =>
                        translate(
                            {
                                name: t.en,
                                nameZh: '',
                            },
                            'name',
                        ),
                    ),
                )
                .flat(),
        ])
    }, [events, t, translate])

    const filteredEvents = useMemo(() => {
        if (tab === 0) {
            return events
        }

        return events.filter((item) =>
            item.tags
                .map((t) =>
                    translate(
                        {
                            name: t.en,
                            nameZh: '',
                        },
                        'name',
                    ),
                )
                .flat()
                .includes(tabs[tab]),
        )
    }, [tab, events, tabs, translate])

    const getStatusClassName = (status: string) => {
        return cn({
            [styles.indicateUpcoming]: status === 'Upcoming',
            [styles.indicateCurrent]: status === 'Current',
            [styles.indicatePast]: status === 'Past',
        })
    }

    const dateFormat = (date_from: string, date_to: string): string => {
        const date = `${new Date(date_from).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        })} — ${new Date(date_to).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        })}`

        return date
    }

    const handleShowMore = () => {
        setVisibleCount((prev) =>
            Math.min(prev + (breakpointsCount - 1), filteredEvents.length),
        )

        if (visibleCount + breakpointsCount >= filteredEvents.length) {
            setExpanded(true)
        }
    }

    const handleShowLess = () => {
        setVisibleCount(breakpointsCount)
        setExpanded(false)
    }

    const visibleEvents = filteredEvents.slice(0, visibleCount)

    return (
        <>
            <HeaderNavigation mode={'light'} />

            <Box
                pt={isSmLg ? 80 : '128px'}
                width={'100%'}
                pb={isSmLg ? 80 : '128px'}
            >
                <ContentContainer>
                    <Flex width={'100%'}>
                        <h1 className={styles.title}>
                            {t('pages.events.title')}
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
                <Flex flexDir={'column'} width={'100%'}>
                    <Grid
                        mt={'64px'}
                        mb={'64px'}
                        width={'100%'}
                        gridTemplateColumns={'1fr 1fr 1fr 1fr 1fr 1fr'}
                        gap={'64px'}
                        rowGap={'64px'}
                    >
                        {visibleEvents.map((eventItem, index) => (
                            <Link
                                key={index}
                                className={styles.slide}
                                href={`/events/${eventItem.id}`}
                            >
                                <motion.div
                                    className={styles.slideContent}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className={styles.imgContainer}>
                                        {eventItem.cover && (
                                            <img
                                                alt={eventItem.title}
                                                src={eventItem.cover}
                                            />
                                        )}
                                        <div className={styles.filter} />
                                        <div
                                            className={
                                                styles.indicatorImageWrap
                                            }
                                        >
                                            <div
                                                className={cn(
                                                    styles.indicateImage,
                                                    getStatusClassName(
                                                        eventItem?.status,
                                                    ),
                                                )}
                                            />
                                            <span>{eventItem.status}</span>
                                        </div>
                                    </div>

                                    <div className={styles.slideContentText}>
                                        <Flex
                                            flexDir={'column'}
                                            gap={isMobile ? 0 : 32}
                                        >
                                            <div
                                                className={
                                                    styles.indicatorTextWrap
                                                }
                                            >
                                                <div
                                                    className={cn(
                                                        styles.indicateText,
                                                        getStatusClassName(
                                                            eventItem?.status,
                                                        ),
                                                    )}
                                                />
                                                <span>{eventItem.status}</span>
                                            </div>

                                            <Flex
                                                className={
                                                    styles.slideContentTextBoxOne
                                                }
                                                flexDir={'column'}
                                                gap={8}
                                            >
                                                {eventItem.tags && (
                                                    <span
                                                        className={
                                                            styles.preTitle
                                                        }
                                                    >
                                                        {tab === 0
                                                            ? eventItem.tags
                                                                  .map((t) =>
                                                                      translate(
                                                                          {
                                                                              name: t.en,
                                                                              nameZh: '',
                                                                          },
                                                                          'name',
                                                                      ),
                                                                  )
                                                                  .join(' ')
                                                            : eventItem.tags
                                                                  .map((t) =>
                                                                      translate(
                                                                          {
                                                                              name: t.en,
                                                                              nameZh: '',
                                                                          },
                                                                          'name',
                                                                      ),
                                                                  )
                                                                  .find(
                                                                      (
                                                                          tagName,
                                                                      ) =>
                                                                          tagName ===
                                                                          tabs[
                                                                              tab
                                                                          ],
                                                                  ) ||
                                                              eventItem.tags[0]
                                                                  .en}
                                                    </span>
                                                )}
                                                <Flex
                                                    className={
                                                        styles.slideContentTextBoxTwo
                                                    }
                                                    flexDir={'column'}
                                                    gap={8}
                                                >
                                                    <h3
                                                        className={styles.title}
                                                    >
                                                        {eventItem.title}
                                                    </h3>
                                                    <p className={styles.desc}>
                                                        {dateFormat(
                                                            eventItem.date_from,
                                                            eventItem.date_to,
                                                        )}
                                                    </p>
                                                    <p
                                                        className={
                                                            styles.descDetail
                                                        }
                                                    >
                                                        {eventItem.subtitle}
                                                    </p>
                                                </Flex>
                                            </Flex>
                                        </Flex>

                                        <Flex flexDir={'column'}>
                                            <span className={styles.subAddres}>
                                                {eventItem.author}
                                            </span>
                                            <span className={styles.addres}>
                                                {eventItem.city},{' '}
                                                {eventItem.location}
                                            </span>
                                        </Flex>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </Grid>
                    <Flex justifyContent="center" mt="20px" gap={20}>
                        {filteredEvents.length > breakpointsCount && (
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

export default Events

export async function getServerSideProps() {
    let events: IEvent[] = []

    try {
        events = (await getEvents()) || []
        const mainEvent = events.find((item) => item.is_main_event)
        const eventsWithoutMain = events.filter((item) => !item.is_main_event)
        const sortedEvents = mainEvent
            ? [mainEvent, ...eventsWithoutMain]
            : events

        return {
            props: {
                events: sortedEvents,
            },
        }
    } catch (error) {
        console.error('Error fetching events:', error)
        return {
            props: {
                events: [],
            },
        }
    }
}
