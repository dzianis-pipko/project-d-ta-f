import { useState } from 'react'
import styles from '@/components/AppleSlider/Slides/PersonSlides/PersonSlides.module.scss'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { Person } from '@/api/authors'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import { formatPersonName } from '@/utils/personUtils'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import Link from 'next/link'

interface PersonSlidesProps {
    persons: Person[]
    mode: 'curator' | 'artist'
    loaded: boolean
}

export const PersonSlides = ({ persons, mode, loaded }: PersonSlidesProps) => {
    const slideSpacing = 24

    return (
        <>
            {persons
                .filter((p) => !!p.avatarBig)
                .map((person, index) => (
                    <PersonSlide
                        key={index}
                        person={person}
                        slideSpacing={slideSpacing}
                        mode={mode}
                        loaded={loaded}
                    />
                ))}
        </>
    )
}

const PersonSlide = ({
    person,
    slideSpacing,
    mode,
    loaded,
}: {
    person: Person
    slideSpacing: number
    mode: 'curator' | 'artist'
    loaded: boolean
}) => {
    const { translate } = useTranslate()
    const { isMobile } = useBreakpoints()
    const [hovered, setHovered] = useState(false)
    const options = {
        poster: person.avatarBig,
        sources: [
            {
                src: person.avatarBigVideo,
                type: 'video/mp4',
                selected: true,
            },
        ],
        aspectRatio: '16:9',
        autoplay: 'muted',
        preload: 'auto',
    }

    return (
        <Link
            className={styles.slide}
            style={{
                paddingRight: `${slideSpacing}px`,
            }}
            href={getLinkWithSlug(`/${mode}/${person.id}`, person)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div
                style={{
                    right: `${slideSpacing}px`,
                }}
                className={styles.slideContent}
            >
                <div
                    className={styles.slideBg}
                    style={{ width: `calc(100% - ${slideSpacing}px)` }}
                >
                    <h3>{mode === 'curator' ? 'Curator' : 'Artist'}</h3>
                    <p>{formatPersonName(person, translate)}</p>
                </div>
            </div>

            {loaded && (
                <Video
                    className={styles.videoContainer}
                    options={options}
                    hovered={isMobile ? undefined : hovered}
                />
            )}
        </Link>
    )
}
