import { useTranslation } from 'react-i18next'
import { useTranslate } from '@/utils/hooks/useTranslate'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { isDarkColorBetter } from '@/utils/drops'
import { defaultDropColor } from '@/const/defaults'
import styles from '@/pages/drop/components/DropComponent.module.scss'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { MintingBadge } from '@/components/MainPageComponents/FeaturedDrop/components/MintingBadge/MintingBadge'
import { Accordion } from '@/pages/drop/components/Accordion'
import { Box, Flex } from '@chakra-ui/react'
import { NotifyMeButton } from '@/pages/drop/components/NotifyMeButton'
import { DropFAQ } from '@/pages/drop/components/DropFAQ/DropFAQ'
import { DropCardBadge } from '@/components/DropCardBadge/DropCardBadge'
import { Footer } from '@/components/Footer/Footer'
import { TokenCard } from '@/pages/drop/components/TokenCard'
import { Drop } from '@/api/drops'
import { formatPersonName } from '@/utils/personUtils'
import Sticky from 'react-stickynode'

interface IProps {
    drop: Drop
    type: 'upcoming' | 'current'
}

export function DropComponent({ drop, type }: IProps) {
    const { t } = useTranslation()
    const { translate } = useTranslate()
    const { isMobile } = useBreakpoints()
    console.log(drop)
    return (
        <>
            <HeaderNavigation
                mode={
                    isDarkColorBetter(drop.color || defaultDropColor)
                        ? 'light'
                        : 'dark'
                }
            />

            <div style={{ background: drop.color }} className={styles.header}>
                <Video
                    options={{
                        poster: drop.previewImg,
                        sources: [
                            {
                                src: drop.previewVideo,
                                type: 'video/mp4',
                                selected: true,
                            },
                        ],
                        autoplay: 'muted',
                        preload: 'auto',
                    }}
                    className={styles.video}
                />
            </div>

            <div className={styles.wrapper}>
                <ContentContainer>
                    <div className={styles.content}>
                        <Sticky
                            enabled={!isMobile}
                            top={75}
                            bottomBoundary={'#sticky-node-stopper'}
                        >
                            <div className={styles.info}>
                                <MintingBadge
                                    date={drop.startAt}
                                    count={drop.tokens.length}
                                    mode={'light'}
                                />

                                <h1 className={styles.title}>
                                    {translate(drop, 'name')}
                                </h1>

                                {isMobile ? (
                                    <>
                                        {drop.about && (
                                            <Accordion
                                                title={t('pages.drop.about')}
                                            >
                                                <p className={styles.text}>
                                                    {translate(drop, 'about')}
                                                </p>
                                            </Accordion>
                                        )}

                                        <Accordion
                                            title={t('pages.drop.emailCTA')}
                                        >
                                            <Box width={'100%'}>
                                                <NotifyMeButton
                                                    mode={'dark'}
                                                    onClick={console.log}
                                                />
                                            </Box>
                                        </Accordion>

                                        {drop.curator.id !== 0 && drop.note && (
                                            <Accordion
                                                title={t(
                                                    'pages.drop.curatorialStatement',
                                                )}
                                            >
                                                <p className={styles.text}>
                                                    {translate(drop, 'note')}
                                                </p>

                                                <div
                                                    className={
                                                        styles.artistBadge
                                                    }
                                                >
                                                    {translate(
                                                        drop.curator,
                                                        'name',
                                                    )}

                                                    {drop.curator.avatar ? (
                                                        <img
                                                            src={
                                                                drop.curator
                                                                    .avatar
                                                            }
                                                            alt={translate(
                                                                drop.curator,
                                                                'name',
                                                            )}
                                                        />
                                                    ) : (
                                                        <Box w={'4px'} />
                                                    )}
                                                </div>
                                            </Accordion>
                                        )}

                                        {drop.artists?.map((artist) => {
                                            return (
                                                <Accordion
                                                    key={artist.id}
                                                    title={t(
                                                        'pages.drop.aboutTheArtist',
                                                    )}
                                                >
                                                    <Flex
                                                        flexDirection={'column'}
                                                    >
                                                        <p
                                                            className={
                                                                styles.text
                                                            }
                                                        >
                                                            {translate(
                                                                artist,
                                                                'bio',
                                                            )}
                                                        </p>

                                                        <div
                                                            className={
                                                                styles.artistBadge
                                                            }
                                                        >
                                                            {formatPersonName(
                                                                artist,
                                                                translate,
                                                            )}

                                                            {artist.avatar ? (
                                                                <img
                                                                    src={
                                                                        artist.avatar
                                                                    }
                                                                    alt={formatPersonName(
                                                                        artist,
                                                                        translate,
                                                                    )}
                                                                />
                                                            ) : (
                                                                <Box
                                                                    w={'4px'}
                                                                />
                                                            )}
                                                        </div>
                                                    </Flex>
                                                </Accordion>
                                            )
                                        })}

                                        {drop.presses.length > 0 && (
                                            <Accordion
                                                title={t(
                                                    'pages.drop.featuredPress',
                                                )}
                                            >
                                                <Flex flexDirection={'column'}>
                                                    {drop.presses.map(
                                                        (press) => {
                                                            return (
                                                                <a
                                                                    key={
                                                                        press.id
                                                                    }
                                                                    href={
                                                                        press.link
                                                                    }
                                                                    target={
                                                                        '_blank'
                                                                    }
                                                                    rel={
                                                                        'noreferrer'
                                                                    }
                                                                    className={
                                                                        styles.press
                                                                    }
                                                                >
                                                                    <img
                                                                        src={
                                                                            press.previewImg
                                                                        }
                                                                        alt={
                                                                            press.text
                                                                        }
                                                                    />

                                                                    {translate(
                                                                        press,
                                                                        'text',
                                                                    )}
                                                                </a>
                                                            )
                                                        },
                                                    )}
                                                </Flex>
                                            </Accordion>
                                        )}
                                        {drop.faq && drop.faq.length > 0 && (
                                            <Accordion
                                                title={t('pages.drop.faqBadge')}
                                            >
                                                <Flex flexDirection={'column'}>
                                                    <Box mb={'24px'}>
                                                        <p
                                                            className={
                                                                styles.text
                                                            }
                                                        >
                                                            {t(
                                                                'pages.drop.faqExplanation',
                                                            )}
                                                        </p>
                                                    </Box>
                                                    <DropFAQ faq={drop.faq} />
                                                </Flex>
                                            </Accordion>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        {drop.about && (
                                            <Box className={styles.card}>
                                                <DropCardBadge
                                                    text={t('pages.drop.about')}
                                                    color={drop.color}
                                                />
                                                <p className={styles.text}>
                                                    {translate(drop, 'about')}
                                                </p>
                                            </Box>
                                        )}

                                        <Box className={styles.card}>
                                            <Flex
                                                justifyContent={'space-between'}
                                                alignItems={'center'}
                                            >
                                                {t('pages.drop.emailCTA')}
                                                <NotifyMeButton
                                                    mode={'dark'}
                                                    onClick={console.log}
                                                />
                                            </Flex>
                                        </Box>

                                        {drop.artists?.map((artist) => {
                                            return (
                                                <Box
                                                    key={artist.id}
                                                    className={styles.card}
                                                >
                                                    <DropCardBadge
                                                        text={t(
                                                            'pages.drop.aboutTheArtist',
                                                        )}
                                                        color={drop.color}
                                                    />

                                                    <p className={styles.text}>
                                                        {translate(
                                                            artist,
                                                            'bio',
                                                        )}
                                                    </p>

                                                    <div
                                                        className={
                                                            styles.artistBadge
                                                        }
                                                    >
                                                        {formatPersonName(
                                                            artist,
                                                            translate,
                                                        )}

                                                        {artist.avatar ? (
                                                            <img
                                                                src={
                                                                    artist.avatar
                                                                }
                                                                alt={formatPersonName(
                                                                    artist,
                                                                    translate,
                                                                )}
                                                            />
                                                        ) : (
                                                            <Box w={'4px'} />
                                                        )}
                                                    </div>
                                                </Box>
                                            )
                                        })}

                                        {drop.curator.id !== 0 && (
                                            <Box className={styles.card}>
                                                <DropCardBadge
                                                    text={t(
                                                        'pages.drop.curatorialStatement',
                                                    )}
                                                    color={drop.color}
                                                />

                                                <p className={styles.text}>
                                                    {translate(drop, 'note')}
                                                </p>

                                                <div
                                                    className={
                                                        styles.artistBadge
                                                    }
                                                >
                                                    {translate(
                                                        drop.curator,
                                                        'name',
                                                    )}

                                                    {drop.curator.avatar ? (
                                                        <img
                                                            src={
                                                                drop.curator
                                                                    .avatar
                                                            }
                                                            alt={translate(
                                                                drop.curator,
                                                                'name',
                                                            )}
                                                        />
                                                    ) : (
                                                        <Box w={'4px'} />
                                                    )}
                                                </div>
                                            </Box>
                                        )}

                                        {drop.presses.length > 0 && (
                                            <Box className={styles.card}>
                                                <DropCardBadge
                                                    text={t(
                                                        'pages.drop.featuredPress',
                                                    )}
                                                    color={drop.color}
                                                />

                                                <Flex
                                                    mt={'24px'}
                                                    flexDirection={'column'}
                                                >
                                                    {drop.presses.map(
                                                        (press) => {
                                                            return (
                                                                <a
                                                                    key={
                                                                        press.id
                                                                    }
                                                                    href={
                                                                        press.link
                                                                    }
                                                                    target={
                                                                        '_blank'
                                                                    }
                                                                    rel={
                                                                        'noreferrer'
                                                                    }
                                                                    className={
                                                                        styles.press
                                                                    }
                                                                >
                                                                    <img
                                                                        src={
                                                                            press.previewImg
                                                                        }
                                                                        alt={
                                                                            press.text
                                                                        }
                                                                    />

                                                                    {translate(
                                                                        press,
                                                                        'text',
                                                                    )}
                                                                </a>
                                                            )
                                                        },
                                                    )}
                                                </Flex>
                                            </Box>
                                        )}

                                        {drop.faq && drop.faq.length > 0 && (
                                            <Box className={styles.card}>
                                                <DropCardBadge
                                                    text={t(
                                                        'pages.drop.faqBadge',
                                                    )}
                                                    color={drop.color}
                                                />
                                                <Box mb={'24px'}>
                                                    <p className={styles.text}>
                                                        {t(
                                                            'pages.drop.faqExplanation',
                                                        )}
                                                    </p>
                                                </Box>
                                                <DropFAQ faq={drop.faq} />
                                            </Box>
                                        )}
                                    </>
                                )}
                            </div>
                        </Sticky>

                        <div className={styles.tokens}>
                            {drop.tokens?.map((token, index) => (
                                <TokenCard
                                    key={index}
                                    token={token}
                                    type={type}
                                    dropId={drop.id}
                                />
                            ))}
                        </div>
                    </div>
                    <div id={'sticky-node-stopper'} />
                </ContentContainer>
            </div>

            <Footer mode={'light'} />
        </>
    )
}
