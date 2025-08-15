import axios from 'axios'
import styles from './Drop.module.scss'
import { TokensList } from '../../components/TokensList/TokensList'
import { TextGroup } from '../../components/TextGroup/TextGroup'
import { useTranslation } from 'react-i18next'
import { CollapsibleText } from '../../components/CollapsibleText/CollapsibleText'
import { SquareButton } from '../../components/Buttons/SquareButton/SquareButton'
import { DiscordIcon, MetaverseIcon } from '../../assets'
import HeaderNavigation from '../../components/HeaderNavigation/HeaderNavigation'
import { ContentContainer } from '../../components/ContentContainer/ContentContainer'
import { Footer } from '../../components/Footer/Footer'
import { useEffect, useState } from 'react'
import { DropCardMedia } from '../../components/DropCard/components/DropCardMedia'
import useBreakpoints from '../../utils/hooks/useBreakpoints'

const FutureDrop = ({ drop }) => {
    const { isMobile } = useBreakpoints()
    const { t } = useTranslation()
    const [time, setTime] = useState()

    useEffect(() => {
        setTime(
            new Date(drop.startAt * 1000).toLocaleString([], {
                year: 'numeric',
                month: 'numeric',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            }),
        )
    }, [drop.startAt])

    return (
        <>
            <HeaderNavigation />

            <ContentContainer>
                <div className={styles.container}>
                    <div className={styles.infoContainer}>
                        <div className={styles.contentLeft}>
                            <span className={styles.date}>{time}</span>
                            <span className={styles.name}>{drop.name}</span>
                            <TextGroup
                                text={drop.artists
                                    .map((artist) => artist.name)
                                    .join(', ')}
                                title={
                                    drop.artists.length > 1
                                        ? t('common.groupDrop')
                                        : t('common.soloDrop')
                                }
                            />

                            <DropCardMedia
                                playVideo
                                fullscreenOnClick
                                drop={{
                                    ...drop,
                                    previewImg: isMobile
                                        ? drop.previewImgMobile
                                        : drop.previewImgDesktop,
                                    previewVideo: isMobile
                                        ? drop.previewVideoMobile
                                        : drop.previewVideoDesktop,
                                }}
                                className={styles.media}
                                onlyContent
                            />

                            <div className={styles.discordButton}>
                                {drop.discord && (
                                    <SquareButton
                                        onClick={() =>
                                            window.open(
                                                drop.discord,
                                                '_blank',
                                                'noopener noreferrer',
                                            )
                                        }
                                        text={t('pages.drop.discord')}
                                        icon={<DiscordIcon />}
                                    />
                                )}
                            </div>
                            {drop.spatial && (
                                <SquareButton
                                    onClick={() =>
                                        window.open(
                                            drop.spatial,
                                            '_blank',
                                            'noopener noreferrer',
                                        )
                                    }
                                    text={t('pages.drop.metaverse')}
                                    mode={'light'}
                                    icon={<MetaverseIcon />}
                                />
                            )}
                        </div>

                        {drop.curator.id !== 0 && (
                            <div className={styles.contentRight}>
                                <div className={styles.curatorContainer}>
                                    {drop.curator.avatar && (
                                        <img
                                            className={styles.avatar}
                                            src={drop.curator.avatar}
                                            alt={'Curator'}
                                        />
                                    )}
                                    <TextGroup
                                        text={drop.curator.name}
                                        title={t('common.curatorsNote')}
                                    />
                                </div>
                                <CollapsibleText text={drop.note} />
                            </div>
                        )}
                    </div>

                    <div className={styles.tokensContainer}>
                        <TokensList tokens={drop?.tokens} showSoldOut />
                    </div>

                    <Footer />
                </div>
            </ContentContainer>
        </>
    )
}

export async function getServerSideProps(context) {
    const response = await axios
        .post(`${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/feature-drop`, {
            id: parseInt(context.params.id),
        })
        .catch(() => null)

    if (!response?.data) {
        return {
            redirect: {
                permanent: false,
                destination: '/',
            },
            props: {},
        }
    }

    return { props: { drop: response.data } }
}

export default FutureDrop
