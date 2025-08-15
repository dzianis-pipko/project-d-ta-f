import styles from './Collection.module.scss'
import { DefaultButton } from '@/components/Buttons/DefaultButton/DefaultButton'
// import { CuratorsSelectionTokenCard } from '@/components/MainPageComponents/CuratorsSelection/components/CuratorsSelectionTokenCard'
import { useRouter } from 'next/router'
import React, { useEffect, useMemo, useState } from 'react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { TokenWithLink } from '@/pages/artist/components/artistPage'
import cn from 'classnames'
import { TokenCard } from './components/TokenCard'

interface ICuratorsSelection {
    tokens: TokenWithLink[]
    isArtwork?: boolean
}

export const Collection = ({ tokens, isArtwork }: ICuratorsSelection) => {
    const [_, setLoaded] = useState(false)
    const { push } = useRouter()
    const { isMobile, isSmLg } = useBreakpoints()

    let collectionCountDisplay: number
    if (isMobile) {
        collectionCountDisplay = 6
    } else if (isSmLg) {
        collectionCountDisplay = 3
    } else {
        collectionCountDisplay = 4
    }

    useEffect(() => {
        const handleLoad = () => {
            setLoaded(true)
        }

        window.addEventListener('load', handleLoad)
        return () => {
            window.removeEventListener('load', handleLoad)
            setLoaded(false)
        }
    }, [])

    const items = useMemo(() => {
        return tokens?.map((token) => {
            return (
                // <CuratorsSelectionTokenCard
                //     key={token.id}
                //     token={token}
                //     imgHeight="390px"
                // />
                <TokenCard key={token.id} token={token} imgHeight="390px" />
            )
        })
    }, [tokens])

    if (tokens?.length === 0) return null

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span
                    className={cn(
                        styles.title,
                        isArtwork && styles.titleArtwork,
                    )}
                >
                    {'COLLECTION'}
                </span>
                {!isMobile && (
                    <DefaultButton
                        onClick={() => {
                            push('/drops')
                        }}
                        mode={'grayBlack'}
                        size={'md'}
                    >
                        {'VIEW COLLECTIONS'}
                    </DefaultButton>
                )}
                {isMobile && (
                    <DefaultButton
                        onClick={() => {
                            push('/drops')
                        }}
                        mode={'grayBlack'}
                        size={'md'}
                        className={styles.button}
                    >
                        {'View All'}
                    </DefaultButton>
                )}
            </div>
            <ul className={styles.mobileContainer}>
                {items?.slice(0, collectionCountDisplay).map((item, index) => (
                    <li key={index} className={styles.mobileSection}>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
        // <ContentContainer>
        //     <div className={styles.container}>
        //         <div className={styles.header}>
        //             <span
        //                 className={cn(styles.title, isArtwork && styles.titleArtwork)}
        //             >
        //                 {'COLLECTION'}
        //             </span>
        //             {!isMobile && (
        //                 <DefaultButton
        //                     onClick={() => {
        //                         push('/drops')
        //                     }}
        //                     mode={'grayBlack'}
        //                     size={'md'}
        //                 >
        //                     {'VIEW COLLECTIONS'}
        //                 </DefaultButton>
        //             )}
        //             {isMobile && (
        //                 <DefaultButton
        //                     onClick={() => {
        //                         push('/drops')
        //                     }}
        //                     mode={'grayBlack'}
        //                     size={'md'}
        //                     className={styles.button}
        //                 >
        //                     {'View All'}
        //                 </DefaultButton>
        //             )}
        //         </div>
        //         <ul className={styles.mobileContainer}>
        //             {items
        //                 ?.slice(0, collectionCountDisplay)
        //                 .map((item, index) => (
        //                     <li key={index} className={styles.mobileSection}>
        //                         {item}
        //                     </li>
        //                 ))}
        //         </ul>
        //     </div>
        // </ContentContainer>
    )
}
