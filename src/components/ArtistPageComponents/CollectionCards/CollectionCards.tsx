import { Token } from '@/api/drops'
import styles from '../../MainPageComponents/CuratorsSelection/components/CuratorsSelectionTokenCard.module.scss'
import { AvailableBadge } from '@/components/MainPageComponents/CuratorsSelection/components/AvailableBadge'
import React, { useEffect } from 'react'
import { formatPersonName } from '@/utils/personUtils'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { formatPriceForDisplay } from '@/utils/formatPriceForDisplay'
import { ethers } from 'ethers'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import { useRouter } from 'next/router'
import { appStore } from '@/stores/AppStore'
import cn from 'classnames'

export const CollectionCards = ({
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

    useEffect(() => {
        setLoaded(true)
    }, [])

    // TODO: rm duplicates
    // const soldOut = useMemo(
    //     () => token.sold >= token.editions || token.type === 'OLD',
    //     [token.sold, token.editions, token.type],
    // )
    const price = formatPriceForDisplay(
        ethers.formatUnits(String(token.price), 'ether'),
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
            </div>

            <div className={styles.info}>
                <span className={styles.artist}>
                    {formatPersonName(token.artist, translate)}
                </span>
                <span className={styles.tokenName}>
                    {translate(token, 'name')}
                </span>
                <span className={styles.tokenPrice}>
                    <span>{priceUsd ? '$' + priceUsd : ''}</span>&nbsp;
                    {priceToDisplay}
                </span>
            </div>
        </div>
    )
}
