import { Person } from '@/api/authors'
import { useMemo } from 'react'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import styles from './PersonCard.module.scss'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { formatPersonName } from '@/utils/personUtils'
import { getLinkWithSlug } from '@/utils/linksWithSlug'
import Link from 'next/link'

interface PersonCardProps {
    person: Person
    link?: string
    gridList?: boolean
}

export const PersonCard = ({
    person,
    gridList,
    link = '/curator/',
}: PersonCardProps) => {
    const { translate } = useTranslate()

    // console.log('person: ', person)

    const name = formatPersonName(person, translate)

    const options = useMemo(() => {
        return {
            // poster: person.avatarBig,
            poster: person.avatar,
            sources: [
                {
                    // src: person.avatarBigVideo,
                    src: '',
                    type: 'video/mp4',
                    selected: true,
                },
            ],
            aspectRatio: '16:9',
            autoplay: 'muted',
            preload: 'auto',
        }
    }, [person])

    return (
        <Link
            href={getLinkWithSlug(link + person.id, person)}
            style={{
                width: '100%',
                cursor: 'pointer',
                position: 'relative',
            }}
        >
            <div
                className={
                    gridList === true ? styles.gridImg : styles.containerImg
                }
            >
                <Video className={styles.videoContainer} options={options} />
            </div>

            <div className={styles.cardContent}>
                <h2>{name}</h2>
            </div>
        </Link>
    )
}
