import styles from './CollectionToken.module.scss'
import { AvailableBadge } from '@/components/MainPageComponents/CuratorsSelection/components/AvailableBadge'
import React, { useEffect, useState } from 'react'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import { useRouter } from 'next/router'
import cn from 'classnames'
import Image from 'next/image'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { Favorite, FavoriteActive } from '@/assets'
import { Token } from '@/api/drops'
import { appStore } from '@/stores/AppStore'
import { formatPriceForDisplay } from '@/utils/formatPriceForDisplay'
import { ethers } from 'ethers'
import { formatDate } from '@/utils/dateFormat'
import { addToFavorites, removeFromFavorites } from '@/api/favorites'

export const CollectionToken = ({
    token,
    imgHeight,
    containerMod,
    isGrid = true,
    isMenuOpen = true,
    customLink,
}: {
    token: Token
    imgHeight?: string
    containerMod?: boolean
    isGrid?: boolean
    isMenuOpen?: boolean
    customLink?: string
}) => {
    const { push } = useRouter()
    const [loaded, setLoaded] = React.useState(false)
    const { isMobile, isLg } = useBreakpoints()
    const [isFavorite, setIsFavorite] = useState(false)

    useEffect(() => {
        setLoaded(true)
    }, [])

    // const soldOut = token.status === 'Sold'

    const handleFavorite = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (isFavorite) {
            removeFromFavorites(token.id)
        } else {
            addToFavorites(token.id)
        }
        setIsFavorite(!isFavorite)
    }
    const price = token.price
        ? formatPriceForDisplay(
              ethers.formatUnits(String(token.price), 'ether'),
          )
        : '0'
    const priceUsd = appStore.ethPrice
        ? (appStore.ethPrice * parseFloat(price))
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
              .split('.')[0]
        : ''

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
    console.log('token', token)

    return (
        <div
            onClick={() =>
                push(
                    customLink
                        ? customLink
                        : getLinkWithSlug(`/token/${token.id}`, token),
                )
            }
            className={cn(
                styles.container,
                containerMod && styles.containerMod,
                !isGrid && styles.containerModLine,
                isMenuOpen && !isGrid && styles.containerModIsMenu,
            )}
        >
            {!isMenuOpen && !isGrid && !isLg && !isMobile && (
                <div className={styles.containerBadgeContainer}>
                    <AvailableBadge status={token.status} />
                </div>
            )}
            <div
                className={styles.frame}
                style={imgHeight ? { height: imgHeight } : {}}
            >
                {isGrid && (
                    <div className={styles.badgeContainer}>
                        <AvailableBadge status={token.status} />
                    </div>
                )}
                {!isGrid && isMobile && (
                    <div className={styles.badgeContainer}>
                        <AvailableBadge status={token.status} />
                    </div>
                )}
                <div
                    onClick={(e) => handleFavorite(e)}
                    className={cn(
                        styles.containerFavorite,
                        isFavorite && styles.containerFavoriteActive,
                    )}
                >
                    {isFavorite ? <FavoriteActive /> : <Favorite />}
                </div>

                {loaded && (
                    <Image
                        className={styles.image}
                        src={token.previewImg}
                        alt={token.name}
                        width={100}
                        height={100}
                        objectFit="contain"
                    />
                )}
            </div>

            <div className={styles.info}>
                <div className={styles.infoWrap}>
                    {/* {((!isGrid && !isMenuOpen && isLg) || isMobile) && (
            <div className={styles.infoBadgeContainer}>
              <AvailableBadge available={!soldOut} />
            </div>
          )} */}
                    {!isGrid && !isMenuOpen && isLg && (
                        <div className={styles.infoBadgeContainer}>
                            <AvailableBadge status={token.status} />
                        </div>
                    )}
                    {!isGrid && isMenuOpen && !isMobile && (
                        <div className={styles.infoBadgeContainer}>
                            <AvailableBadge status={token.status} />
                        </div>
                    )}

                    {!isGrid && !isMobile && (
                        <span className={styles.infoDate}>
                            {formatDate(token.release_date)}
                        </span>
                    )}

                    <span className={styles.artist}>{token.name}</span>
                    <span className={styles.tokenName}>
                        {token.artistName || token.artist.name}
                    </span>
                    <span className={styles.tokenPrice}>
                        <span>{priceUsd ? '$' + priceUsd : ''}</span>&nbsp;
                        {priceToDisplay}
                    </span>

                    {!isGrid && !isMobile && (
                        <p
                            className={cn(
                                styles.infoDescription,
                                isMenuOpen && styles.infoDescriptionMenuOpen,
                                isLg && styles.infoDescriptionMenuOpen,
                                isMobile && styles.infoDescriptionMenuOpen,
                            )}
                        >
                            {token.note}
                        </p>
                    )}
                </div>
                {!isGrid && !isMobile && (
                    <DefaultButton mode={'black'} onClick={() => null}>
                        <span className={styles.buttonText}>
                            {'View Collection'}
                        </span>
                    </DefaultButton>
                )}
            </div>
        </div>
    )
}
