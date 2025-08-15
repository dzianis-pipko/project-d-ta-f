import { useTranslate } from '@/utils/hooks/useTranslate'
import { useTranslation } from 'react-i18next'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import styles from '@/pages/drop/components/DropComponent.module.scss'
import { Box, Flex } from '@chakra-ui/react'
import { EthCircle, EthCircleSmall } from '@/assets'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import { NotifyMeButton } from '@/pages/drop/components/NotifyMeButton'
import { Token } from '@/api/drops'
import { ethers } from 'ethers'
import { formatPriceForDisplay } from '@/utils/formatPriceForDisplay'
import React, { useEffect, useRef, useState } from 'react'
import useOnScreen from '@/utils/hooks/useOnScreen'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import Link from 'next/link'

interface ITokenCardProps {
    token: Token
    type?: 'current' | 'upcoming'
    dropId?: number
    style?: React.CSSProperties
}

export const TokenCard = ({
    token,
    style = {},
    type = 'current',
}: ITokenCardProps) => {
    const { translate } = useTranslate()
    const { t } = useTranslation()
    const { isMobile } = useBreakpoints()
    const [hovered, setHovered] = useState(false)

    const [loaded, setLoaded] = useState(false)
    const containerRef = useRef<HTMLAnchorElement>(null)
    const onScreen = useOnScreen(containerRef, '600px')

    useEffect(() => {
        function is_cached(img_url: string) {
            let imgEle: HTMLImageElement | null = document.createElement('img')
            imgEle.src = img_url
            const loaded = imgEle.complete || imgEle.width + imgEle.height > 0
            imgEle = null
            return loaded
        }

        if (token.previewImg && is_cached(token.previewImg)) {
            setLoaded(true)
        }
    }, [token.previewImg])

    useEffect(() => {
        if (onScreen) {
            setLoaded(true)
        }
    }, [onScreen])

    const priceToDisplay =
        token.type === 'OLD'
            ? `${
                  token.price
                      ? formatPriceForDisplay(
                            ethers.formatUnits(String(token.price), 'ether'),
                        )
                      : ''
              } DAI`
            : `${
                  token.price
                      ? formatPriceForDisplay(
                            ethers.formatUnits(String(token.price), 'ether'),
                        )
                      : ''
              } ETH`

    return (
        <Link
            href={
                type === 'current'
                    ? getLinkWithSlug(`/token/${token.id}`, token)
                    : '#'
            }
            ref={containerRef}
            className={styles.token}
            style={style}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <Flex
                my={isMobile ? 12 : '20px'}
                mx={isMobile ? 12 : '32px'}
                justifyContent={'space-between'}
                alignItems={'center'}
            >
                <div className={styles.tokenNumber}>{token.tokenID}</div>

                {isMobile ? <EthCircleSmall /> : <EthCircle />}
            </Flex>

            {loaded && (
                <Video
                    options={{
                        poster: token.previewImg,
                        sources: [
                            {
                                src: token.previewVideo,
                                type: 'video/mp4',
                                selected: true,
                            },
                        ],
                        autoplay: 'muted',
                        preload: 'auto',
                    }}
                    className={styles.video}
                    hovered={isMobile ? undefined : hovered}
                />
            )}
            <Flex justifyContent={'space-between'} m={isMobile ? 12 : '32px'}>
                <div className={styles.tokenName}>
                    {translate(token, 'name')}
                </div>

                <div className={styles.tokenRightSide}>
                    {type === 'current' ? (
                        <div>
                            <div className={styles.tokenPrice}>
                                {priceToDisplay}
                            </div>
                            {/* TODO: make proper 1 of 1 translation */}
                            {t('pages.drop.remaining')}&nbsp;
                            {token.editions - token.sold}
                            &nbsp;{t('pages.drop.of')}&nbsp;{token.editions}
                        </div>
                    ) : (
                        <Box maxWidth={'140px'}>
                            <NotifyMeButton
                                mode={'light'}
                                // TODO: add mail notification?
                                onClick={console.log}
                            />
                        </Box>
                    )}
                </div>
            </Flex>
        </Link>
    )
}
