import { Drop, getCurrentDropById, RentToken, Token } from '@/api/drops'
import { useRouter } from 'next/router'
import { useTranslation } from 'react-i18next'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import React, { useCallback, useMemo, useState } from 'react'
import { useTranslate } from '@/utils/hooks/useTranslate'
import axios from 'axios'
import { appStore } from '@/stores/AppStore'
import styles from './Token.module.scss'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Box, Flex } from '@chakra-ui/react'
import { DropCardMedia } from '@/components/DropCard/components/DropCardMedia'
import { ArrowLeftDark } from '@/assets'
import { DropCardBadge } from '@/components/DropCardBadge/DropCardBadge'
import { TokenPurchaseOption } from '@/pages/token/components/TokenPurchaseOption'
import classNames from 'classnames'
import { DropFAQ } from '@/pages/drop/components/DropFAQ/DropFAQ'
import { Footer } from '@/components/Footer/Footer'
import { observer } from 'mobx-react'
import { Accordion } from '@/pages/drop/components/Accordion'
import { formatPersonName } from '@/utils/personUtils'
import {
    formatPriceForDisplay,
    getOptionPriceInEth,
} from '@/utils/formatPriceForDisplay'
import { openAddress } from '@/utils/web3'
import { convertMetadatableObjectToOpengraphItems } from '@/utils/metadata'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import dynamic from 'next/dynamic'

const BuyButton = dynamic(() => import('@/pages/token/components/BuyButton'), {
    ssr: false,
})

export interface IPurchaseOption {
    id: number
    type: 'rent' | 'buy'
    durationDays?: number
    price: string
    title: string
}

interface IProps {
    initialToken: Token
    rentToken: RentToken
    drop: Drop
}

const ADDRESS_TOKEN_OPENSEA = '0x3a2849ea05a4695fdc778dbe286a3e1703b51ef'

const TokenPageComponent = ({ initialToken, drop }: IProps) => {
    const router = useRouter()
    const { t } = useTranslation()
    const { isMobile } = useBreakpoints()
    const { id } = router.query
    const [token, setToken] = useState(initialToken)
    const [selectedOption, setSelectedOption] = useState<number>(0)
    const { translate } = useTranslate()

    const soldOut =
        token.address === ADDRESS_TOKEN_OPENSEA
            ? false
            : token.status === 'Sold'

    const options = useMemo(() => {
        const opts: IPurchaseOption[] = []

        opts.push({
            id: 0,
            type: 'buy',
            price: token.price,
            title:
                token.type === 'ERC-721'
                    ? '1'
                    : t('pages.token.numberOfNumber', {
                          numberOne:
                              token.editions === token.sold
                                  ? token.sold
                                  : 1 + token.sold,
                          numberTwo: token.editions,
                      }),
        })

        return opts
    }, [t, token.editions, token.price, token.sold, token.type])

    const selectedOptionItem = useMemo(() => {
        return options[selectedOption || 0]
    }, [options, selectedOption])

    const loadToken = useCallback(async () => {
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/token`,
            { id: Number(id) },
        )

        if (!response.data) {
            void router.push('/')
        }

        setToken(response.data)
    }, [id, router])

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

    const onBackClick = () => {
        const id = drop.id || token.dropID
        if (id) {
            void router.push(getLinkWithSlug(`/drop/${id}`, drop))
            return
        }

        void router.push('/drops')
    }

    let tokenType = token.type
    if (token.type === 'OLD') {
        tokenType = 'ERC-1155'
    }

    const buyOptions = options.filter((opt) => opt.type === 'buy')
    const rentOptions = options.filter((opt) => opt.type === 'rent')

    const DesktopWrapper = ({
        title,
        children,
    }: {
        title: string
        children: React.ReactNode
    }) => {
        return (
            <Box className={styles.card}>
                <DropCardBadge color={drop.color || '#000000'} text={title} />
                {children}
            </Box>
        )
    }

    const Wrapper = isMobile ? Accordion : DesktopWrapper

    return (
        <>
            <div className={styles.container}>
                <HeaderNavigation
                    logo={isMobile ? 'red' : undefined}
                    mode={'light'}
                />

                <ContentContainer>
                    <Box mb={'128px'} w={'100%'}>
                        <Flex
                            gap={isMobile ? 0 : 64}
                            pt={isMobile ? 92 : 148}
                            flexDirection={isMobile ? 'column' : 'row'}
                        >
                            <div className={styles.leftContent}>
                                {token.siteURL ? (
                                    <iframe
                                        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                                        sandbox="allow-scripts"
                                        src={token.siteURL}
                                        style={{
                                            minHeight: '100px',
                                            width: '100%',
                                            height: isMobile
                                                ? undefined
                                                : '100%',
                                            maxHeight: isMobile
                                                ? undefined
                                                : '80vh',
                                            aspectRatio: '1/1',
                                        }}
                                    />
                                ) : (
                                    <div className={styles.mediaContainer}>
                                        <DropCardMedia
                                            playVideo
                                            fullscreenOnClick
                                            drop={token}
                                            className={styles.media}
                                            onlyContent
                                        />
                                    </div>
                                )}
                            </div>

                            <div className={styles.rightContent}>
                                <button
                                    onClick={onBackClick}
                                    className={styles.backButton}
                                >
                                    <ArrowLeftDark />
                                    <span>{t('common.drop')}</span>
                                </button>

                                <h1 className={styles.tokenName}>
                                    {token.name}
                                </h1>

                                <Flex
                                    flexDirection={'column'}
                                    gap={isMobile ? 12 : 16}
                                    width={'100%'}
                                >
                                    <Wrapper
                                        title={t(
                                            'pages.token.collectorReceives',
                                        )}
                                        defaultOpen={true}
                                    >
                                        {!soldOut ? (
                                            <>
                                                <Flex
                                                    mt={'24px'}
                                                    justifyContent={
                                                        'space-between'
                                                    }
                                                    borderBottom={
                                                        '1px solid #DCDCDC'
                                                    }
                                                    pb={'10px'}
                                                >
                                                    <span
                                                        className={
                                                            styles.cardHeading
                                                        }
                                                    >
                                                        {t('common.editions')}
                                                    </span>
                                                    <span
                                                        className={
                                                            styles.cardHeading
                                                        }
                                                    >
                                                        {t('common.price')}
                                                    </span>
                                                </Flex>

                                                {buyOptions.map(
                                                    (option, index) => (
                                                        <TokenPurchaseOption
                                                            key={index}
                                                            checked={
                                                                option.id ===
                                                                selectedOption
                                                            }
                                                            onChange={() => {
                                                                setSelectedOption(
                                                                    option.id,
                                                                )
                                                            }}
                                                            label={option.title}
                                                            token={token}
                                                            price={formatPriceForDisplay(
                                                                getOptionPriceInEth(
                                                                    option,
                                                                ) + '',
                                                            )}
                                                        />
                                                    ),
                                                )}
                                            </>
                                        ) : (
                                            <>
                                                <Flex
                                                    mt={'24px'}
                                                    justifyContent={
                                                        'space-between'
                                                    }
                                                    borderBottom={
                                                        '1px solid #DCDCDC'
                                                    }
                                                    pb={'10px'}
                                                >
                                                    <span
                                                        className={
                                                            styles.cardHeading
                                                        }
                                                    >
                                                        {t('common.editions')}
                                                    </span>
                                                    <span
                                                        className={
                                                            styles.cardHeading
                                                        }
                                                    >
                                                        {t('common.price')}
                                                    </span>
                                                </Flex>

                                                {buyOptions.map(
                                                    (option, index) => (
                                                        <TokenPurchaseOption
                                                            key={index}
                                                            checked={
                                                                option.id ===
                                                                selectedOption
                                                            }
                                                            onChange={undefined}
                                                            label={option.title}
                                                            token={token}
                                                            price={formatPriceForDisplay(
                                                                getOptionPriceInEth(
                                                                    option,
                                                                ) + '',
                                                            )}
                                                            disabled
                                                        />
                                                    ),
                                                )}
                                            </>
                                        )}

                                        {rentOptions.length > 0 && (
                                            <>
                                                <Flex
                                                    mt={'24px'}
                                                    justifyContent={
                                                        'space-between'
                                                    }
                                                    borderBottom={
                                                        '1px solid #DCDCDC'
                                                    }
                                                    pb={'10px'}
                                                >
                                                    <span
                                                        className={
                                                            styles.cardHeading
                                                        }
                                                    >
                                                        {t('common.licence')}
                                                    </span>
                                                    <span
                                                        className={
                                                            styles.cardHeading
                                                        }
                                                    >
                                                        {t(
                                                            'pages.token.personalLicence',
                                                        )}
                                                    </span>
                                                </Flex>

                                                {rentOptions.map(
                                                    (option, index) => (
                                                        <TokenPurchaseOption
                                                            key={index}
                                                            token={token}
                                                            checked={
                                                                option.id ===
                                                                selectedOption
                                                            }
                                                            onChange={() => {
                                                                setSelectedOption(
                                                                    option.id,
                                                                )
                                                            }}
                                                            label={option.title}
                                                            price={formatPriceForDisplay(
                                                                String(
                                                                    getOptionPriceInEth(
                                                                        option,
                                                                    ),
                                                                ),
                                                                4,
                                                            )}
                                                        />
                                                    ),
                                                )}
                                            </>
                                        )}

                                        <Box
                                            mt={'22px'}
                                            className={styles.details}
                                        >
                                            {token.details}
                                        </Box>

                                        <Box mt={'31px'}>
                                            {soldOut &&
                                            !isOwnedByCurrentUser ? (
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
                                                    selectedOptionItem={
                                                        selectedOptionItem
                                                    }
                                                    token={token}
                                                    loadToken={loadToken}
                                                    isOwnedByCurrentUser={
                                                        isOwnedByCurrentUser
                                                    }
                                                    soldOut={soldOut}
                                                />
                                            )}
                                        </Box>
                                    </Wrapper>

                                    <Wrapper
                                        title={t('pages.drop.aboutTheArtist')}
                                    >
                                        <p className={styles.text}>
                                            {translate(token.artist, 'bio')}
                                        </p>

                                        <div className={styles.artistBadge}>
                                            {formatPersonName(
                                                token.artist,
                                                translate,
                                            )}

                                            {token.artist.avatar ? (
                                                <img
                                                    src={token.artist.avatar}
                                                    alt={formatPersonName(
                                                        token.artist,
                                                        translate,
                                                    )}
                                                />
                                            ) : (
                                                <Box w={'4px'} />
                                            )}
                                        </div>
                                    </Wrapper>

                                    {drop.note && drop.curator.id !== 0 && (
                                        <Wrapper
                                            title={t(
                                                'pages.drop.curatorialStatement',
                                            )}
                                        >
                                            <p className={styles.text}>
                                                {translate(drop, 'note')}
                                            </p>

                                            <div className={styles.artistBadge}>
                                                {translate(
                                                    drop.curator,
                                                    'name',
                                                )}

                                                {drop.curator.avatar ? (
                                                    <img
                                                        src={
                                                            drop.curator.avatar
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
                                        </Wrapper>
                                    )}

                                    <Wrapper title={t('pages.token.details')}>
                                        <Box mt={'38px'} />

                                        <div className={styles.cardPoint}>
                                            <span
                                                className={
                                                    styles.cardPointTitle
                                                }
                                            >
                                                {t(
                                                    'pages.token.contactAddress',
                                                )}
                                            </span>
                                            <span
                                                onClick={() =>
                                                    openAddress(token.address)
                                                }
                                                className={
                                                    styles.contractAddress
                                                }
                                            >
                                                {token.address.substring(0, 6)}
                                                ...
                                            </span>
                                        </div>

                                        <div className={styles.cardPoint}>
                                            <span
                                                className={
                                                    styles.cardPointTitle
                                                }
                                            >
                                                {t('pages.token.tokenId')}
                                            </span>
                                            <span
                                                className={
                                                    styles.cardPointValue
                                                }
                                            >
                                                {token.tokenID}
                                            </span>
                                        </div>

                                        <div className={styles.cardPoint}>
                                            <span
                                                className={
                                                    styles.cardPointTitle
                                                }
                                            >
                                                {t('pages.token.tokenStandard')}
                                            </span>
                                            <span
                                                className={
                                                    styles.cardPointValue
                                                }
                                            >
                                                {tokenType}
                                            </span>
                                        </div>

                                        <div className={styles.cardPoint}>
                                            <span
                                                className={
                                                    styles.cardPointTitle
                                                }
                                            >
                                                {t('pages.token.blockchain')}
                                            </span>
                                            <span
                                                className={
                                                    styles.cardPointValue
                                                }
                                            >
                                                {'Ethereum'}
                                            </span>
                                        </div>
                                    </Wrapper>

                                    {drop.faq && drop.faq.length > 0 && (
                                        <Wrapper
                                            title={t('pages.drop.faqBadge')}
                                        >
                                            <Box mb={'24px'}>
                                                <p className={styles.text}>
                                                    {t(
                                                        'pages.drop.faqExplanation',
                                                    )}
                                                </p>
                                            </Box>

                                            <DropFAQ faq={drop.faq} />
                                        </Wrapper>
                                    )}
                                </Flex>
                            </div>
                        </Flex>
                    </Box>
                </ContentContainer>

                <Footer mode={isMobile ? 'dark' : 'light'} />
            </div>
        </>
    )
}
export default observer(TokenPageComponent)

export async function getTokenServerSideProps(context: {
    params: { id: string; dropId: string }
}) {
    const { data: token } = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/tokens/${context.params.id}`,
    )

    let rentToken = {}
    if (token.rentTokenID) {
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL || ''}/api/rent-token`,
            { id: token.rentTokenID },
        )
        rentToken = response.data
    }

    const drop = await getCurrentDropById(/*context.params.id*/)

    const openGraphData = convertMetadatableObjectToOpengraphItems(token)

    return { props: { initialToken: token, rentToken, drop, openGraphData } }
}
