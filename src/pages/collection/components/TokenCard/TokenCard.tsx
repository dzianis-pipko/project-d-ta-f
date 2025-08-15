import styles from './TokenCard.module.scss'
import { AvailableBadge } from '@/components/MainPageComponents/CuratorsSelection/components/AvailableBadge'
import React, { useMemo } from 'react'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import { useRouter } from 'next/router'
import cn from 'classnames'
import Image from 'next/image'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import Button from '@/ui/Button/Button'
import { Favorite, FavoriteActive } from '@/assets'
import { Box, Flex } from '@chakra-ui/react'
import { CollectionTokens } from '@/api/collections'
import { appStore } from '@/stores/AppStore'
import { observer } from 'mobx-react'
import { formatDate } from '@/utils/dateFormat'
import { addToFavorites, removeFromFavorites } from '@/api/favorites'

const TokenCard = observer(
    ({
        token,
        imgHeight,
        containerMod,
        isGrid = true,
        isMenuOpen = true,
        customLink,
    }: {
        token: CollectionTokens
        imgHeight?: string
        containerMod?: boolean
        isGrid?: boolean
        isMenuOpen?: boolean
        customLink?: string
    }) => {
        const { push } = useRouter()
        const router = useRouter()
        const { translate } = useTranslate()
        const { isMobile, isLg, isSmLg } = useBreakpoints()
        const isInFavorites = appStore.favoritesIds.has(token.id.toString())
        const { id: idCollection } = router.query
        // console.log('idCollection+: ', idCollection);

        // const soldOut = useMemo(
        //     () => token.sold >= token.editions || token.type === 'OLD',
        //     [token.sold, token.editions, token.type],
        // )

        const formattedPrice = useMemo(() => {
            try {
                const priceInEth = parseFloat(token.price) / 1e18

                const priceUsd = appStore.ethPrice
                    ? (appStore.ethPrice * priceInEth)
                          .toString()
                          .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                          .split('.')[0]
                    : ''
                return {
                    eth: priceInEth.toFixed(3),
                    usd: priceUsd ? `$${priceUsd}` : '',
                }
            } catch (error) {
                console.error('Error formatting price:', error)
                return {
                    eth: '0',
                    usd: '',
                }
            }
        }, [token.price, appStore.ethPrice])

        const handleFavorite = (e: React.MouseEvent) => {
            e.stopPropagation()
            if (isInFavorites) {
                appStore.deleteFavorite(token.id.toString())
                removeFromFavorites(token.id)
            } else {
                appStore.addFavorite(token.id.toString())
                addToFavorites(token.id)
            }
        }

        const handleBuyNow = (e: React.MouseEvent) => {
            e.stopPropagation()
            push(
                customLink
                    ? customLink
                    : getLinkWithSlug(`/token/${token.id}`, token),
            )
        }

        const handleDownloadArtwork = (e: React.MouseEvent) => {
            e.stopPropagation()
        }

        const isOwner = useMemo(() => {
            return (
                appStore.currentUser?.wallet === token.address &&
                Boolean(token.address)
            )
        }, [appStore.currentUser?.wallet, token.address])

        return (
            <div
                onClick={() =>
                    push(
                        {
                            pathname: getLinkWithSlug(
                                `/token/${token.id}`,
                                token,
                            ),
                            query: { idCollection: `${idCollection}` },
                        },
                        undefined,
                        { shallow: true },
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
                            <AvailableBadge isArtwork status={token.status} />
                        </div>
                    )}
                    {!isGrid && isMobile && (
                        <div className={styles.badgeContainer}>
                            <AvailableBadge isArtwork status={token.status} />
                        </div>
                    )}
                    <div
                        onClick={(e) => handleFavorite(e)}
                        className={cn(
                            styles.containerFavorite,
                            isInFavorites && styles.containerFavoriteActive,
                        )}
                    >
                        {isInFavorites ? <FavoriteActive /> : <Favorite />}
                    </div>

                    <Image
                        className={styles.image}
                        src={token.previewImg}
                        alt={token.name}
                        width={100}
                        height={100}
                        objectFit="contain"
                    />
                </div>

                <div className={styles.info}>
                    <div className={styles.infoWrap}>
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

                        <span
                            className={cn(
                                styles.artist,
                                isGrid && isMobile
                                    ? styles.artistCollectionGridMod
                                    : '',
                                !isGrid && isMobile
                                    ? styles.artistCollectionLineMod
                                    : '',
                            )}
                        >
                            {translate(token, 'name')}
                        </span>
                        <span
                            className={cn(
                                styles.tokenName,
                                isGrid && isMobile
                                    ? styles.tokenNameCollectionGridMod
                                    : '',
                                !isGrid && isMobile
                                    ? styles.tokenNameCollectionLineMod
                                    : '',
                            )}
                        >
                            {/* {'Massimo Magee'} */}
                            {/* {formatPersonName(token.artist, translate)} */}
                            {/* {(token?.artists || [])
                                .map((artist) => artist.name)
                                .join(', ')} */}
                            {/* {(token?.artist.name)} */}
                            {/* || [])
                                .map((artist) => artist.name)
                                .join(', ')} */}
                            {`${token?.artist.name} ${token?.artist.surname}`}
                        </span>

                        {!isGrid && !isMobile && (
                            <span className={styles.tokenSignature}>
                                {`${token.editions === 1 ? 'Unique' : 'Limited'} Edition`}
                            </span>
                        )}

                        {!isMenuOpen && !isGrid && !isMobile && (
                            <div className={styles.contentsContainer}>
                                <h3 className={styles.contentsTitle}>
                                    CONTENTS
                                </h3>
                                <p className={styles.contentsDesc}>
                                    {token.details}
                                </p>
                            </div>
                        )}
                    </div>
                    <Flex w={'100%'} flexDirection={'column'}>
                        <span
                            className={cn(
                                styles.tokenPrice,
                                !isGrid ? styles.tokenPriceMod : '',
                                !isGrid && isMobile
                                    ? styles.tokenPriceModMobile
                                    : '',
                                isGrid && isMobile
                                    ? styles.tokenPriceCollectionMod
                                    : '',
                            )}
                        >
                            <span>{formattedPrice.usd}</span>&nbsp;
                            {formattedPrice.eth} ETH
                        </span>
                        {isOwner ? (
                            <Button
                                variant="secondary"
                                className={styles.downloadButton}
                                onClick={handleDownloadArtwork}
                            >
                                {/*   <Box width={17} h={16}>
                                    <DownloadIcon />
                                </Box>
                                Download artwork */}
                                Sold
                            </Button>
                        ) : (
                            <Box
                                mt={isMobile ? 8 : 24}
                                className={cn(
                                    styles.viewCollectionButton,
                                    !isGrid
                                        ? styles.viewCollectionButtonMod
                                        : '',
                                    isMobile && isSmLg
                                        ? styles.viewCollectionButtonMod
                                        : '',
                                )}
                            >
                                <DefaultButton
                                    mode={'black'}
                                    onClick={handleBuyNow}
                                >
                                    <span className={styles.buttonText}>
                                        {'BUY NOW'}
                                    </span>
                                </DefaultButton>
                            </Box>
                        )}
                    </Flex>
                </div>
            </div>
        )
    },
)

export default TokenCard
