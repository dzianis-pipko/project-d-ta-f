import { Partner } from '@/api/main'
import { useTranslate } from '@/utils/hooks/useTranslate'
import styles from './PartnersSection.module.scss'
import React from 'react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import Marquee from 'react-fast-marquee'
import Image from 'next/image'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

interface IPartners {
    partners: Partner[]
}

export const PartnersSection = ({ partners }: IPartners) => {
    const { translate } = useTranslate()
    const { isSm } = useBreakpoints()

    if (partners.length === 0) return null

    return (
        <>
            <ContentContainer>
                <div className={styles.header}>
                    <span className={styles.title}>{'Partners'}</span>
                </div>
            </ContentContainer>

            <Marquee autoFill>
                {partners
                    .map((p) => ({
                        src: p.previewImg,
                        name: translate(p, 'text'),
                    }))
                    .map(({ src, name }, index) => (
                        <div key={name + index} className={styles.imageWrapper}>
                            <Image
                                src={src}
                                alt={name}
                                width={isSm ? 204 : 284}
                                height={isSm ? 72 : 100}
                                objectFit="contain"
                            />
                        </div>
                    ))}
            </Marquee>
        </>
    )
}
