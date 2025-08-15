import { AvailableBadge } from '@/components/MainPageComponents/CuratorsSelection/components/AvailableBadge'
import styles from './HeaderSectionRight.module.scss'
import { Box, Flex, IconButton } from '@chakra-ui/react'
import { CopyArtwork } from '@/assets'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import React, { useCallback, useMemo, useState } from 'react'
import { Token } from '@/api/drops'
import BuyButton from '../../../BuyButton'
import axios from 'axios'
import { appStore } from '@/stores/AppStore'
import { IPurchaseOption } from '@/pages/token/components/TokenPageComponent'

import { formatDate } from '@/utils/dateFormat'

interface TooltipProps {
    label: string
    isVisible: boolean
}

const Tooltip: React.FC<TooltipProps> = ({ label, isVisible }) => {
    return (
        <div className={`${styles.tooltip} ${isVisible ? styles.visible : ''}`}>
            {label}
        </div>
    )
}

interface IHeaderSectionRight {
    token: Token
}

const ADDRESS_TOKEN_OPENSEA = '0x3a2849ea05a4695fdc778dbe286a3e1703b51ef7'

const HeaderSectionRight = ({ token: initialToken }: IHeaderSectionRight) => {
    const { isMobile, isSmLg } = useBreakpoints()
    // const [isOpen, setIsOpen] = useState(false)
    const [token, setToken] = useState(initialToken)
    console.log('token+: ', token)
    // const [isOpen, setIsOpen] = useState(false)
    const [isCopied, setIsCopied] = useState(false)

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

    const shortenedAddress = `${token?.address?.slice(0, 5)}...${token?.address?.slice(-4)}`

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(token.address)
            setIsCopied(true)
            setTimeout(() => setIsCopied(false), 2000)
        } catch (error) {
            console.error('Copy error: ', error)
        }
    }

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
    }, [token?.price, appStore.ethPrice])

    return (
        <div className={styles.rightContent}>
            <Flex
                flexDirection={'column'}
                gap={isMobile ? 32 : isSmLg ? 32 : 64}
                width={'100%'}
            >
                <Flex
                    flexDir={'column'}
                    gap={isMobile ? 16 : 32}
                    width={'100%'}
                >
                    {!isMobile && (
                        <div className={styles.badgeContainer}>
                            <AvailableBadge status={token?.status} isArtwork />
                        </div>
                    )}

                    <div className={styles.titleContainer}>
                        {token?.release_date && (
                            <span className={styles.tokenDate}>
                                {formatDate(token?.release_date)}
                            </span>
                        )}

                        <h1 className={styles.tokenName}>{token?.name}</h1>
                        <p className={styles.tokenAuthor}>
                            {`${token?.artist.name} ${token?.artist.surname}`}
                        </p>
                    </div>

                    <div className={styles.uniqueContainer}>
                        <p className={styles.tokenUnique}>
                            {`${token?.editions === 1 ? 'Unique' : 'Limited'} Edition`}
                        </p>
                    </div>
                </Flex>

                <Flex flexDir={'column'} gap={8} width={'100%'}>
                    <div className={styles.contentsContainer}>
                        <h3 className={styles.contentsTitle}>CONTENTS</h3>
                        <p className={styles.contentsDesc}>
                            {token?.details}
                            {/* ZIP Archive, HTML Page, Adaptive, <br />
                            Dimensions variable, 536 KB <br />
                            <span className={styles.contentsDescDecor}>
                                Artists + Collector Rights
                            </span> */}
                        </p>
                    </div>

                    <Box w={'100%'} h={1} background={'#F2F2F2'} />

                    <div className={styles.contentsContainer}>
                        <h3 className={styles.contentsTitle}>TOKEN ID</h3>
                        <p className={styles.contentsDesc}>{token?.tokenID}</p>
                    </div>

                    <Box w={'100%'} h={1} background={'#F2F2F2'} />

                    <div className={styles.contentsContainer}>
                        <h3 className={styles.contentsTitle}>TOKEN STANDART</h3>
                        <p className={styles.contentsDesc}>{token?.type}</p>
                    </div>

                    <Box w={'100%'} h={1} background={'#F2F2F2'} />

                    <div className={styles.contentsContainer}>
                        <h3 className={styles.contentsTitle}>BLOCKCHAIN</h3>
                        <p className={styles.contentsDesc}>
                            Ethereum
                            {/* {token.blockchain} */}
                        </p>
                    </div>

                    <Box w={'100%'} h={1} background={'#F2F2F2'} />

                    <div className={styles.contentsContainer}>
                        <h3 className={styles.contentsTitle}>ADDRESS</h3>
                        <div className={styles.contentsDescContainer}>
                            {token?.address && (
                                <p className={styles.contentsDescCopyText}>
                                    {shortenedAddress}
                                    {/* 0xbc4...f13d */}
                                </p>
                            )}

                            <IconButton
                                icon={<CopyArtwork />}
                                onClick={handleCopy}
                                aria-label="Copy Address"
                                size="sm"
                                marginLeft="8px"
                            />
                            <Tooltip label="Copied!" isVisible={isCopied} />
                            {/* <span className={styles.contentsDescCopyIcon}>
                                <CopyArtwork />
                            </span> */}
                        </div>
                    </div>
                </Flex>

                <Flex flexDir={'column'} gap={32} width={'100%'}>
                    <div className={styles.priceContainer}>
                        {/* <span>{formattedPrice.usd}</span>&nbsp;
                        {formattedPrice.eth} ETH */}
                        {/* <p className={styles.priceResult}>${'2421'}</p>
                        <p className={styles.priceToken}>{'1.0'} ETH</p> */}
                        <p className={styles.priceResult}>
                            {formattedPrice.usd}
                        </p>
                        <p className={styles.priceToken}>
                            {formattedPrice.eth} ETH
                        </p>
                    </div>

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
                    {/*    onClick={() => setIsOpen(true)}*/}
                    {/*>*/}
                    {/*    <span className={styles.buttonText}>*/}
                    {/*        /!* <BuyNowIcon /> *!/*/}
                    {/*        {'BUY NOW'}*/}
                    {/*    </span>*/}
                    {/*</DefaultButton>*/}
                </Flex>

                {/* <Wrapper
                    title={t('pages.token.collectorReceives')}
                    defaultOpen={true}
                  >
                    {!soldOut ? (
                      <>
                        <Flex
                          mt={'24px'}
                          justifyContent={'space-between'}
                          borderBottom={'1px solid #DCDCDC'}
                          pb={'10px'}
                        >
                          <span className={styles.cardHeading}>
                            {t('common.editions')}
                          </span>
                          <span className={styles.cardHeading}>
                            {t('common.price')}
                          </span>
                        </Flex>

                        {buyOptions.map((option, index) => (
                          <TokenPurchaseOption
                            key={index}
                            checked={option.id === selectedOption}
                            onChange={() => {
                              setSelectedOption(option.id)
                            }}
                            label={option.title}
                            token={token}
                            price={formatPriceForDisplay(
                              getOptionPriceInEth(option) + '',
                            )}
                          />
                        ))}
                      </>
                    ) : (
                      <>
                        <Flex
                          mt={'24px'}
                          justifyContent={'space-between'}
                          borderBottom={'1px solid #DCDCDC'}
                          pb={'10px'}
                        >
                          <span className={styles.cardHeading}>
                            {t('common.editions')}
                          </span>
                          <span className={styles.cardHeading}>
                            {t('common.price')}
                          </span>
                        </Flex>

                        {buyOptions.map((option, index) => (
                          <TokenPurchaseOption
                            key={index}
                            checked={option.id === selectedOption}
                            onChange={undefined}
                            label={option.title}
                            token={token}
                            price={formatPriceForDisplay(
                              getOptionPriceInEth(option) + '',
                            )}
                            disabled
                          />
                        ))}
                      </>
                    )}

                    {rentOptions.length > 0 && (
                      <>
                        <Flex
                          mt={'24px'}
                          justifyContent={'space-between'}
                          borderBottom={'1px solid #DCDCDC'}
                          pb={'10px'}
                        >
                          <span className={styles.cardHeading}>
                            {t('common.licence')}
                          </span>
                          <span className={styles.cardHeading}>
                            {t('pages.token.personalLicence')}
                          </span>
                        </Flex>

                        {rentOptions.map((option, index) => (
                          <TokenPurchaseOption
                            key={index}
                            token={token}
                            checked={option.id === selectedOption}
                            onChange={() => {
                              setSelectedOption(option.id)
                            }}
                            label={option.title}
                            price={formatPriceForDisplay(
                              String(getOptionPriceInEth(option)),
                              4,
                            )}
                          />
                        ))}
                      </>
                    )}

                    <Box mt={'22px'} className={styles.details}>
                      {token.details}
                    </Box>

                    <Box mt={'31px'}>
                      {soldOut && !canRent && !isOwnedByCurrentUser ? (
                        <button
                          className={classNames(
                            styles.buyNowButton,
                            styles.soldOut,
                          )}
                        >
                          {t('pages.token.soldOut')}
                        </button>
                      ) : (
                        <BuyButton
                          selectedOptionItem={selectedOptionItem}
                          token={token}
                          rentToken={rentToken}
                          drop={drop}
                          loadToken={loadToken}
                          isOwnedByCurrentUser={isOwnedByCurrentUser}
                          canRent={canRent}
                          soldOut={soldOut}
                        />
                      )}
                    </Box>
                  </Wrapper>

                  <Wrapper title={t('pages.drop.aboutTheArtist')}>
                    <p className={styles.text}>
                      {translate(token.artist, 'bio')}
                    </p>

                    <div className={styles.artistBadge}>
                      {formatPersonName(token.artist, translate)}

                      {token.artist.avatar ? (
                        <img
                          src={token.artist.avatar}
                          alt={formatPersonName(token.artist, translate)}
                        />
                      ) : (
                        <Box w={'4px'} />
                      )}
                    </div>
                  </Wrapper>

                  {drop.note && drop.curator.id !== 0 && (
                    <Wrapper title={t('pages.drop.curatorialStatement')}>
                      <p className={styles.text}>{translate(drop, 'note')}</p>

                      <div className={styles.artistBadge}>
                        {translate(drop.curator, 'name')}

                        {drop.curator.avatar ? (
                          <img
                            src={drop.curator.avatar}
                            alt={translate(drop.curator, 'name')}
                          />
                        ) : (
                          <Box w={'4px'} />
                        )}
                      </div>
                    </Wrapper>
                  )}

                  <Wrapper title={t('pages.token.details')}>
                    <Box mt={'38px'} />

                    <div className={styles.cardPoint}>
                      <span className={styles.cardPointTitle}>
                        {t('pages.token.contactAddress')}
                      </span>
                      <span
                        onClick={() => openAddress(token.address)}
                        className={styles.contractAddress}
                      >
                        {token.address.substring(0, 6)}...
                      </span>
                    </div>

                    <div className={styles.cardPoint}>
                      <span className={styles.cardPointTitle}>
                        {t('pages.token.tokenId')}
                      </span>
                      <span className={styles.cardPointValue}>
                        {token.tokenID}
                      </span>
                    </div>

                    <div className={styles.cardPoint}>
                      <span className={styles.cardPointTitle}>
                        {t('pages.token.tokenStandard')}
                      </span>
                      <span className={styles.cardPointValue}>{tokenType}</span>
                    </div>

                    <div className={styles.cardPoint}>
                      <span className={styles.cardPointTitle}>
                        {t('pages.token.blockchain')}
                      </span>
                      <span className={styles.cardPointValue}>
                        {'Ethereum'}
                      </span>
                    </div>
                  </Wrapper>

                  {drop.faq && drop.faq.length > 0 && (
                    <Wrapper title={t('pages.drop.faqBadge')}>
                      <Box mb={'24px'}>
                        <p className={styles.text}>
                          {t('pages.drop.faqExplanation')}
                        </p>
                      </Box>

                      <DropFAQ faq={drop.faq} />
                    </Wrapper>
                  )} */}
            </Flex>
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
export default HeaderSectionRight
