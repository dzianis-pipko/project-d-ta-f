import styles from './CreatorBadge.module.scss'
import React, { CSSProperties, useState } from 'react'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { Box } from '@chakra-ui/react'
import { CuratorBadgeLink } from '@/assets'
import { Person } from '@/api/authors'
import classNames from 'classnames'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { formatPersonName } from '@/utils/personUtils'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import Link from 'next/link'

interface IProps {
    title: string
    person: Person
    mode?: 'dark' | 'light'
    style?: CSSProperties
    zIndexOnHover?: number
}

export const CreatorBadge = ({
    title,
    person,
    style,
    zIndexOnHover,
    mode = 'dark',
}: IProps) => {
    const { translate } = useTranslate()
    const name = formatPersonName(person, translate)
    const [hovered, setHovered] = useState(false)
    const { isMobile } = useBreakpoints()

    // TODO: add prop if needed later
    const isArtist = title.toLowerCase().includes('artist')

    return (
        <Link
            href={getLinkWithSlug(
                `/${isArtist ? 'artist' : 'curator'}/${person.id}`,
                person,
            )}
            className={classNames(styles.creatorBadge, styles[mode])}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                ...style,
                zIndex: hovered ? zIndexOnHover : style?.zIndex,
            }}
        >
            <div>
                <span className={styles.creatorTitle}>
                    {translate(person, 'position') || title}
                </span>
                <span className={styles.creatorName}>{name}</span>
            </div>

            {person.avatar ? (
                <>
                    {hovered && !isMobile ? (
                        <CuratorBadgeLink />
                    ) : (
                        <img src={person.avatar} alt={name} />
                    )}
                </>
            ) : (
                <Box height={isMobile ? 28 : 40} width={12} />
            )}
        </Link>
    )
}
