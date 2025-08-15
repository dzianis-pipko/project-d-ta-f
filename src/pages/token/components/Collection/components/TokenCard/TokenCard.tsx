import { Token } from '@/api/drops'
import styles from './TokenCard.module.scss'
import { AvailableBadge } from '@/components/MainPageComponents/CuratorsSelection/components/AvailableBadge'
import React, { useCallback, useMemo, useState } from 'react'
// import { formatPersonName } from '@/utils/personUtils'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { formatPriceForDisplay } from '@/utils/formatPriceForDisplay'
import { ethers } from 'ethers'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import { useRouter } from 'next/router'
import { appStore } from '@/stores/AppStore'
import cn from 'classnames'
import Image from 'next/image'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import Button from '@/ui/Button/Button'
import { DownloadIcon, Favorite, FavoriteActive } from '@/assets'
import { Box, Flex } from '@chakra-ui/react'
import BuyButton from '@/pages/token/components/BuyButton'
import axios from 'axios'
import { IPurchaseOption } from '@/pages/token/components/TokenPageComponent'
import { addToFavorites, removeFromFavorites } from '@/api/favorites'
import { formatDate } from '@/utils/dateFormat'

const ADDRESS_TOKEN_OPENSEA = '0x3a2849ea05a4695fdc778dbe286a3e1703b51ef'

const TokenCard = ({
    token: initialToken,
    imgHeight,
    containerMod,
    isGrid = true,
    isMenuOpen = true,
    // isCollection,
}: {
    token: Token
    imgHeight?: string
    containerMod?: boolean
    isGrid?: boolean
    isMenuOpen?: boolean
    // isCollection?: boolean
}) => {
    const { push } = useRouter()
    const { translate } = useTranslate()
    const { isMobile, isLg, isSmLg } = useBreakpoints()
    const [isFavorite, setIsFavorite] = useState(false)
    // const [isOpen, setIsOpen] = useState(false)
    const [token, setToken] = useState(initialToken)

    // TODO: rm duplicates
    const soldOut =
        token.address !== ADDRESS_TOKEN_OPENSEA && token.status === 'Sold'

    const options = useMemo(() => {
        const opts: IPurchaseOption[] = []

        opts.push({
            id: 0,
            type: 'buy',
            price: token.price,
            title:
                token.type === 'ERC-721'
                    ? '1'
                    : `${
                          token.editions === token.sold
                              ? token.sold
                              : 1 + token.sold
                      } of ${token.editions}`,
        })

        return opts
    }, [token.editions, token.price, token.sold, token.type])

    const loadToken = useCallback(async () => {
        const response = await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/token/${token.id}`,
        )

        setToken(response.data)
    }, [])

    const isOwnedByCurrentUser = useMemo(() => {
        if (!token) {
            return false
        }
        if (token.type === 'ERC-721') {
            return (
                appStore.currentUser?.wallet?.toLowerCase() ===
                token?.owner?.toLowerCase()
            )
        }
        if (token.type === 'ERC-1155') {
            return token?.owners?.includes(
                appStore?.currentUser?.wallet?.toLowerCase() || '',
            )
        }
        if (token.type === 'OLD') {
            return token?.owners?.includes(
                appStore?.currentUser?.wallet?.toLowerCase() || '',
            )
        }

        return false

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token, appStore.currentUser?.wallet])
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

    // gridTemplateColumns={
    //           isMobile ? '1fr' : isLg ? 'repeat(9, 1fr)' : 'repeat(12, 1fr)'
    //         }

    const handleFavorite = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (isFavorite) {
            removeFromFavorites(token.id)
        } else {
            addToFavorites(token.id)
        }
        setIsFavorite(!isFavorite)
    }
    // const handleBuyNow = (e: React.MouseEvent) => {
    //     e.stopPropagation()
    //     setIsOpen(true)
    // }
    const handleDownloadArtwork = (e: React.MouseEvent) => {
        e.stopPropagation()
    }
    const handleListForSale = (e: React.MouseEvent) => {
        e.stopPropagation()
    }

    return (
        <div
            onClick={() => push(getLinkWithSlug(`/token/${token.id}`, token))}
            className={cn(
                styles.container,
                containerMod && styles.containerMod,
                !isGrid && styles.containerModLine,
                isMenuOpen && !isGrid && styles.containerModIsMenu,
            )}
        >
            {!isMenuOpen && !isGrid && !isLg && !isMobile && (
                <div className={styles.containerBadgeContainer}>
                    <AvailableBadge status={token.status} isArtwork />
                </div>
            )}
            <div
                className={styles.frame}
                style={imgHeight ? { height: imgHeight } : {}}
            >
                {isGrid && (
                    <div className={styles.badgeContainer}>
                        <AvailableBadge status={token.status} isArtwork />
                    </div>
                )}
                {!isGrid && isMobile && (
                    <div className={styles.badgeContainer}>
                        <AvailableBadge status={token.status} isArtwork />
                    </div>
                )}

                <div
                    onClick={(e) => handleFavorite(e)}
                    className={styles.containerFavorite}
                >
                    {isFavorite ? <FavoriteActive /> : <Favorite />}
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
                    {/* {((!isGrid && !isMenuOpen && isLg) || isMobile) && (
                        <div className={styles.infoBadgeContainer}>
                        <AvailableBadge available={!soldOut} />
                        </div>
                    )} */}
                    {!isGrid && !isMenuOpen && isLg && (
                        <div className={styles.infoBadgeContainer}>
                            <AvailableBadge status={token.status} isArtwork />
                        </div>
                    )}
                    {!isGrid && isMenuOpen && !isMobile && (
                        <div className={styles.infoBadgeContainer}>
                            <AvailableBadge status={token.status} isArtwork />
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
                        {`${token.artist.name} ${token.artist.surname}`}
                    </span>

                    {!isGrid && !isMobile && (
                        <span className={styles.tokenSignature}>
                            {`${token.editions === 1 ? 'Unique' : 'Limited'} Edition`}
                        </span>
                    )}

                    {/* <Button variant="primary" className={styles.infoButton}>
                        LIST FOR SALE
                    </Button>
                    <Button
                        variant="secondary"
                        className={styles.downloadButton}
                    >
                        <DownloadIcon /> Download artwork
                    </Button> */}

                    {!isMenuOpen && !isGrid && !isMobile && (
                        <div className={styles.contentsContainer}>
                            <h3 className={styles.contentsTitle}>CONTENTS</h3>
                            <p className={styles.contentsDesc}>
                                {token?.details}
                            </p>
                        </div>
                    )}

                    {/* <span
                        className={cn(
                            styles.tokenPrice,
                            !isGrid ? styles.tokenPriceMod : '',
                        )}
                    >
                        <span>{priceUsd ? '$' + priceUsd : ''}</span>&nbsp;
                        {priceToDisplay}
                    </span>

                    {isGrid && !isMobile && (
                        <Button variant="primary" className={styles.infoButton}>
                            LIST FOR SALE
                        </Button>
                    )}

                    {isGrid && !isMobile && (
                        <Button
                            variant="secondary"
                            className={styles.downloadButton}
                        >
                            <DownloadIcon /> Download artwork
                        </Button>
                    )} */}
                </div>
                <Flex w={'100%'} flexDirection={'column'}>
                    <span
                        className={cn(
                            styles.tokenPrice,
                            // !isGrid ? styles.tokenPriceMod : '',
                            // !isGrid && isMobile
                            //     ? styles.tokenPriceModMobile
                            //     : '',
                            // isGrid && isMobile
                            //     ? styles.tokenPriceCollectionMod
                            //     : '',
                        )}
                    >
                        <span>{priceUsd ? '$' + priceUsd : ''}</span>&nbsp;
                        {priceToDisplay}
                    </span>
                    {token.id % 2 == 0 && (
                        <Button
                            variant="primary"
                            className={styles.infoButton}
                            onClick={handleListForSale}
                        >
                            LIST FOR SALE
                        </Button>
                    )}
                    {token.id % 2 == 0 && (
                        <Button
                            variant="secondary"
                            className={styles.downloadButton}
                            onClick={handleDownloadArtwork}
                        >
                            <Box width={17} h={16}>
                                <DownloadIcon />
                            </Box>
                            Download artwork
                        </Button>
                    )}
                    {/* {!isGrid && !isMobile && (
                        <DefaultButton mode={'black'} onClick={() => null}>
                            <span className={styles.buttonText}>
                                {'View Collection'}
                            </span>
                        </DefaultButton>
                    )} */}
                    {token.id % 2 !== 0 && (
                        <Box
                            mt={24}
                            className={cn(
                                styles.viewCollectionButton,
                                isMobile || isSmLg
                                    ? styles.viewCollectionButtonMod
                                    : '',
                            )}
                        >
                            {!soldOut && (
                                <BuyButton
                                    token={token}
                                    soldOut={soldOut}
                                    // rentToken={undefined}
                                    selectedOptionItem={options[0]}
                                    loadToken={loadToken}
                                    isOwnedByCurrentUser={isOwnedByCurrentUser}
                                />
                            )}
                            {/*<DefaultButton*/}
                            {/*    mode={'black'}*/}
                            {/*    onClick={handleBuyNow}*/}
                            {/*>*/}
                            {/*    <span className={styles.buttonText}>*/}
                            {/*        {'BUY NOW'}*/}
                            {/*    </span>*/}
                            {/*</DefaultButton>*/}
                        </Box>
                    )}
                </Flex>
                {/* {!isGrid && (
                    <DefaultButton mode={'black'} onClick={() => null}>
                        <span className={styles.buttonText}>
                            {'View Collection'}
                        </span>
                    </DefaultButton>
                )} */}
            </div>
            {/*<ModalBuy*/}
            {/*    mode={'light'}*/}
            {/*    isOpen={isOpen}*/}
            {/*    initialToken={token}*/}
            {/*    onClose={() => {*/}
            {/*        setIsOpen(false)*/}
            {/*    }}*/}
            {/*/>*/}
        </div>
    )
}

export default TokenCard
