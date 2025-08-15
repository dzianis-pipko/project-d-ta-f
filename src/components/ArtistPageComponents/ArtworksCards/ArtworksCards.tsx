import { Token } from '@/api/drops'
import styles from './CuratorsSelectionTokenCard.module.scss'
import { AvailableBadge } from '@/components/MainPageComponents/CuratorsSelection/components/AvailableBadge'
import React, { useEffect, useState } from 'react'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { formatPriceForDisplay } from '@/utils/formatPriceForDisplay'
import { ethers } from 'ethers'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import { useRouter } from 'next/router'
import { appStore } from '@/stores/AppStore'
import cn from 'classnames'
import { Favorite, FavoriteActive } from '@/assets'
/* import { addToFavorites, removeFromFavorites } from '@/api/favorites' */
import { addToFavorites, removeFromFavorites } from '@/api/favorites'
import { Artist } from '@/api/authors'

export const ArtworksCards = ({
    token,
    imgHeight,
    containerMod,
}: {
    token: Token
    imgHeight?: string
    containerMod?: boolean
}) => {
    const { push } = useRouter()
    const { translate } = useTranslate()
    const [loaded, setLoaded] = React.useState(false)
    const [isFavorite, setIsFavorite] = useState(false)
    useEffect(() => {
        setLoaded(true)
    }, [])

    // TODO: rm duplicates
    // const soldOut = useMemo(
    //     () => token.sold >= token.editions || token.type === 'OLD',
    //     [token.sold, token.editions, token.type],
    // )
    const getFullName = (artist: Artist): string => {
        return artist.name + (artist.surname ? ` ${artist.surname}` : '')
    }

    const price = formatPriceForDisplay(
        token.price ? ethers.formatUnits(String(token.price), 'ether') : '0',
    )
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

    const handleFavorite = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (isFavorite) {
            removeFromFavorites(token.id)
        } else {
            addToFavorites(token.id)
        }
        setIsFavorite(!isFavorite)
    }

    return (
        <div
            onClick={() => push(getLinkWithSlug(`/token/${token.id}`, token))}
            className={cn(
                styles.container,
                containerMod && styles.containerMod,
            )}
        >
            <div
                className={styles.frame}
                style={imgHeight ? { height: imgHeight } : {}}
            >
                <div className={styles.badgeContainer}>
                    <AvailableBadge status={token.status} />
                </div>
                {loaded && (
                    <img
                        className={styles.image}
                        src={token.previewImg}
                        alt={token.name}
                    />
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
            </div>

            <div className={styles.info}>
                <span className={styles.artist}>
                    {translate(token, 'name')}
                </span>
                <span className={styles.tokenName}>
                    {getFullName(token.artist)}
                </span>
                <span className={styles.tokenPrice}>
                    <span>{priceUsd ? '$' + priceUsd : ''}</span>&nbsp;
                    {priceToDisplay}
                </span>
            </div>
        </div>
    )
}
