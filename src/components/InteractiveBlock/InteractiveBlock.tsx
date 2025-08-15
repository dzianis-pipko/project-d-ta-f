import { Flex } from '@chakra-ui/react'
import { Token } from '@/api/drops'
import styles from './InteractiveBlock.module.scss'
import { AvailableBadge } from '../MainPageComponents/CuratorsSelection/components/AvailableBadge'
import { DefaultButton } from '../Buttons/DefaultButton/DefaultButton'
import { BuyNowIcon, InteractIcon } from '@/assets'
import { useEffect, useState } from 'react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { useRouter } from 'next/router'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import { formatPersonName } from '@/utils/personUtils'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { formatPriceForDisplay } from '@/utils/formatPriceForDisplay'
import { ethers } from 'ethers'
import { appStore } from '@/stores/AppStore'
import Image from 'next/image'

interface InteractiveBlock {
    tokens: Token[]
    interactiveWork: Token | null
}

export const InteractiveBlock = ({
    tokens,
    interactiveWork,
}: InteractiveBlock) => {
    const [interactive, setInteractive] = useState(false)
    const { isMobile } = useBreakpoints()
    const [loaded, setLoaded] = useState(false)
    const { push } = useRouter()
    const { translate } = useTranslate()

    const [image, setImage] = useState(interactiveWork?.previewImg)
    const [video, setVideo] = useState(interactiveWork?.previewVideo)
    const [iframeUrl, setIframeUrl] = useState(interactiveWork?.siteURL)

    useEffect(() => {
        setImage(interactiveWork?.previewImg)
        setVideo(interactiveWork?.previewVideo)
        setIframeUrl(interactiveWork?.siteURL)
    }, [interactiveWork])

    const price = interactiveWork
        ? formatPriceForDisplay(
              ethers.formatUnits(String(interactiveWork?.price), 'ether'),
          )
        : '0'
    const priceUsd = appStore.ethPrice
        ? (appStore.ethPrice * parseFloat(price))
              .toString()
              .replace(/\B(?=(\d{3})+(?!\d))/g, ',')
              .split('.')[0]
        : ''

    const priceToDisplay = interactiveWork
        ? interactiveWork.type === 'OLD'
            ? `${interactiveWork.price ? price : ''} DAI`
            : `${interactiveWork.price ? price : ''} ETH`
        : null

    // const soldOut = useMemo(
    //     () =>
    //         interactiveWork !== null &&
    //         (interactiveWork.sold >= interactiveWork.editions ||
    //             interactiveWork.type === 'OLD'),
    //     [interactiveWork],
    // )

    useEffect(() => {
        window.addEventListener('load', () => {
            setLoaded(true)
        })
        return () => {
            window.removeEventListener('load', () => {
                setLoaded(false)
            })
        }
    }, [])

    useEffect(() => {
        console.log('image: ', image)
        console.log('video: ', video)
        console.log('iframeUrl: ', iframeUrl)
        console.log('loaded: ', loaded)
    }, [image, video, iframeUrl, loaded])

    /* if siteURL != "" ....
  else OriginalURL */

    const renderContent = () => {
        /*     if (interactive) {
          if (iframeUrl) {
            return (
              <iframe
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                sandbox="allow-scripts"
                src={iframeUrl}
                style={{
                  minHeight: '100px',
                  width: '100%',
                  height: isMobile ? '400px' : '100%',
                  aspectRatio: isMobile
                    ? undefined
                    : interactiveWork?.aspectRatio || '16/9',
                }}
              />
            );
          } else if (video) {
            return (
              <video
                src={video}
                controls
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            );
          }
        } */

        return (
            <Image
                src={image || ''}
                alt={interactiveWork?.name || ''}
                width={100}
                height={100}
                layout="responsive"
            />
        )
    }

    if (tokens.length === 0 && !interactiveWork) return null

    return (
        <Flex w={'100%'}>
            {interactiveWork && (
                <div className={styles.interactiveContainer}>
                    <div className={styles.frame}>
                        <div className={styles.badgeContainer}>
                            <AvailableBadge status={interactiveWork.status} />
                        </div>
                        {/* {!interactive && !isMobile && (
              <div className={styles.buttonContainer}>
                <DefaultButton onClick={() => setInteractive(true)}>
                  <span className={styles.buttonText}>
                    <InteractIcon />
                    {'TAP TO INTERACT'}
                  </span>
                </DefaultButton>
              </div>
            )} */}
                        {!interactive && isMobile && (
                            <div className={styles.buttonContainer}>
                                <button
                                    className={styles.smallBtn}
                                    onClick={() => setInteractive(true)}
                                >
                                    <span className={styles.buttonText}>
                                        <InteractIcon />
                                    </span>
                                </button>
                            </div>
                        )}

                        <div
                            style={{
                                aspectRatio: isMobile
                                    ? undefined
                                    : interactiveWork.aspectRatio || '16/9',
                            }}
                            className={styles.interactiveImage}
                        >
                            {renderContent()}
                        </div>
                    </div>

                    <div className={styles.info}>
                        <div
                            onClick={() =>
                                push(
                                    getLinkWithSlug(
                                        `/token/${interactiveWork.id}`,
                                        interactiveWork,
                                    ),
                                )
                            }
                            className={styles.infoLeft}
                        >
                            <span className={styles.artist}>
                                {formatPersonName(
                                    interactiveWork.artist,
                                    translate,
                                )}
                            </span>

                            <span className={styles.tokenName}>
                                {interactiveWork.name}
                            </span>
                        </div>

                        <div className={styles.infoRight}>
                            <span className={styles.tokenPrice}>
                                <span style={{ color: '#000' }}>
                                    {priceUsd ? '$' + priceUsd : ''}
                                </span>
                                &nbsp;
                                {priceToDisplay}
                            </span>
                            {!isMobile && (
                                <DefaultButton
                                    mode={'redBlack'}
                                    onClick={() =>
                                        push(
                                            getLinkWithSlug(
                                                `/token/${interactiveWork.id}`,
                                                interactiveWork,
                                            ),
                                        )
                                    }
                                >
                                    <span className={styles.buttonText}>
                                        <BuyNowIcon />
                                        {'BUY NOW'}
                                    </span>
                                </DefaultButton>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </Flex>
    )
}
