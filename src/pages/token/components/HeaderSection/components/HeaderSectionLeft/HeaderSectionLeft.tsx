import { DropCardMedia } from '@/components/DropCard/components/DropCardMedia'
import { AvailableBadge } from '@/components/MainPageComponents/CuratorsSelection/components/AvailableBadge'
import styles from './HeaderSectionLeft.module.scss'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
// import { useMemo } from 'react'
import { Token } from '@/api/drops'

interface IHeaderSectionLeft {
    token: Token
}

const HeaderSectionLeft = ({ token }: IHeaderSectionLeft) => {
    const { isMobile } = useBreakpoints()

    // const soldOut = useMemo(
    //     () => token.sold >= token.editions || token.type === 'OLD',
    //     [token.sold, token.editions, token.type],
    // )

    return (
        <div className={styles.leftContent}>
            {/* {token.siteURL ? (
        <iframe
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          sandbox="allow-scripts"
          src={token.siteURL}
          style={{
            minHeight: '100px',
            width: '100%',
            height: isMobile ? undefined : '100%',
            maxHeight: isMobile ? undefined : '80vh',
            aspectRatio: '1/1',
          }}
        />
      ) : (
        <div className={styles.frame}>
          {isMobile && (
            <div className={styles.badgeContainer}>
              <AvailableBadge available={!soldOut} />
            </div>
          )}
          <DropCardMedia
            playVideo
            fullscreenOnClick
            drop={token}
            className={styles.media}
            onlyContent
          />
        </div>
      )} */}
            <div className={styles.frame}>
                {isMobile && (
                    <div className={styles.badgeContainer}>
                        <AvailableBadge status={token?.status} />
                    </div>
                )}
                <DropCardMedia
                    playVideo
                    fullscreenOnClick
                    drop={token}
                    className={styles.media}
                    onlyContent
                />
            </div>
        </div>
    )
}

export default HeaderSectionLeft
