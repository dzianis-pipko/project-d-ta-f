import styles from './CollectionCard.module.scss'
import { AvailableBadge } from '@/components/MainPageComponents/CuratorsSelection/components/AvailableBadge'
import React from 'react'
import { useRouter } from 'next/router'
import cn from 'classnames'
import Image from 'next/image'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { formatDate } from '@/utils/dateFormat'
import { CollectionTokens } from '@/api/collections'

const CollectionCard = ({
    collection,
    imgHeight,
    containerMod,
    isGrid = true,
    isMenuOpen = true,
    customLink,
}: {
    collection: CollectionTokens
    imgHeight?: string
    containerMod?: boolean
    isGrid?: boolean
    isMenuOpen?: boolean
    customLink?: string
}) => {
    const { push } = useRouter()
    const { isMobile, isLg } = useBreakpoints()

    // const soldOut = useMemo(
    //     () =>
    //         collection.sold >= collection.editions || collection.type === 'OLD',
    //     [collection.sold, collection.editions, collection.type],
    // )

    const handleViewCollection = (e: React.MouseEvent) => {
        e.stopPropagation()
        push(customLink ? customLink : `/collection/${collection.id}`)
    }

    const truncateText = (text: string, maxLength: number): string =>
        text.length > maxLength ? `${text.substring(0, maxLength)}...` : text

    return (
        <div
            onClick={() =>
                push(customLink ? customLink : `/collection/${collection.id}`)
            }
            className={cn(
                styles.container,
                containerMod && styles.containerMod,
                !isGrid && styles.containerModLine,
                isMenuOpen && !isGrid && styles.containerModIsMenuOpen,
                !isMenuOpen && !isGrid && styles.containerModIsMenuClose,
            )}
        >
            {!isMenuOpen && !isGrid && !isLg && !isMobile && (
                <div className={styles.containerBadgeContainer}>
                    <AvailableBadge status={collection.status} />
                </div>
            )}
            <div
                className={styles.frame}
                style={imgHeight ? { height: imgHeight } : {}}
            >
                {isGrid && (
                    <div className={styles.badgeContainer}>
                        <AvailableBadge status={collection.status} />
                    </div>
                )}
                {!isGrid && isMobile && (
                    <div className={styles.badgeContainer}>
                        <AvailableBadge status={collection.status} />
                    </div>
                )}

                <Image
                    className={styles.image}
                    src={collection.image}
                    alt={collection.title}
                    width={100}
                    height={100}
                    objectFit="contain"
                />
            </div>

            <div className={styles.info}>
                <div className={styles.infoWrap}>
                    {!isGrid && !isMenuOpen && isLg && (
                        <div className={styles.infoBadgeContainer}>
                            <AvailableBadge status={collection.status} />
                        </div>
                    )}
                    {!isGrid && isMenuOpen && !isMobile && (
                        <div className={styles.infoBadgeContainer}>
                            <AvailableBadge status={collection.status} />
                        </div>
                    )}

                    {!isGrid && !isMobile && (
                        <span className={styles.infoDate}>
                            {formatDate(collection.release_date)}
                        </span>
                    )}

                    <span
                        className={cn(
                            styles.artist,
                            !isGrid ? styles.artistMode : '',
                        )}
                    >
                        {isGrid
                            ? (collection.artists || [])
                                  .map((item) => item.name)
                                  .join(', ')
                            : collection.title}
                    </span>
                    <span
                        className={cn(
                            styles.tokenName,
                            isGrid ? styles.tokenNameMode : '',
                        )}
                    >
                        {isGrid
                            ? collection.title
                            : (collection.artists || [])
                                  .map((item) => item.name)
                                  .join(', ')}
                    </span>
                    <span className={styles.tokenCountArtworks}>
                        {`${collection.tokens_count} ${collection.tokens_count === 1 ? 'artwork' : 'artworks'}`}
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
                            {collection.about
                                ? truncateText(collection.about, 202)
                                : ''}
                        </p>
                    )}
                </div>
                {!isGrid && !isMobile && (
                    <DefaultButton
                        mode={'black'}
                        onClick={handleViewCollection}
                    >
                        <span className={styles.buttonText}>
                            {'VIEW COLLECTION'}
                        </span>
                    </DefaultButton>
                )}
            </div>
        </div>
    )
}

export default CollectionCard
