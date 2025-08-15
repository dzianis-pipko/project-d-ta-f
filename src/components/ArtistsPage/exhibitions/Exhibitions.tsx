// import Link from 'next/link'
import styles from './Exhibitions.module.scss'
import { Artist, Curator } from '@/api/authors'

interface IExhibitions {
    exhibitionsData?: Curator | Artist
}

const LinkifyText: React.FC<{ text: string }> = ({ text }) => {
    const urlRegex =
        /(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9-]+\.[a-zA-Z]{2,})/g

    const parts: (string | JSX.Element)[] = []
    let lastIndex = 0
    let match

    while ((match = urlRegex.exec(text)) !== null) {
        const url = match[0]
        const start = match.index

        if (start > lastIndex) {
            parts.push(text.substring(lastIndex, start))
        }

        parts.push(
            <a
                key={start}
                href={url.startsWith('http') ? url : `http://${url}`}
                target="_blank"
                rel="noopener noreferrer"
            >
                {url}
            </a>,
        )

        lastIndex = start + url.length
    }

    // Добавляем оставшийся текст
    if (lastIndex < text.length) {
        parts.push(text.substring(lastIndex))
    }

    return <p>{...parts}</p>
}

const Exhibitions = ({ exhibitionsData }: IExhibitions) => {
    return (
        <div className={styles.wrapper}>
            {exhibitionsData?.exhibitionsSolo && (
                <div className={styles.container}>
                    <h4>SOLO</h4>
                    {/* <ul>
          <li>The Extended Mind, Talbot Rice Gallery (Edinburgh)</li>
          <li>Karma Mechanics, The Breeder (Athens)</li>
          <li>Mirage Machines, The Breeder (Athens)</li>
          <li>The Talisman of All Beings, Onassis Stegi (Athens)</li>
          <li>Every website is a monument, Gloria Maria Gallery (Milan)</li>
          <li>The Twilight Of The Idols, Cell Projects (London)</li>
          <li>
            The Angelo Foundation School of Music, National Museum of
            Contemporary Art Athens (EMST)
          </li>
        </ul> */}
                    <LinkifyText text={exhibitionsData.exhibitionsSolo} />
                </div>
            )}
            {exhibitionsData?.exhibitionsGroup && (
                <div className={styles.container}>
                    <h4>GROUP</h4>
                    {/* <ul>
            <li>documenta 14, Athens</li>
            <li>documenta 14, Kassel</li>
            <li>I Was Raised on the Internet, MCA (Chicago)</li>
            <li>DESTE Prize: An Anniversary Exhibition, 1999-2015 (Athens)</li>
            <li>TRUST, Kunsthal Charlottenborg (Copenhagen)</li>
            <li>FOOD, SESC Pinheiros (Saõ Paulo)</li>
          </ul> */}
                    <LinkifyText text={exhibitionsData.exhibitionsGroup} />
                </div>
            )}

            {exhibitionsData?.exhibitionsArtResidencies && (
                <div className={styles.container}>
                    <h4>ART RESIDENCIES</h4>
                    {/* <ul>
            <li>Onassis Foundation</li>
          </ul> */}
                    <LinkifyText
                        text={exhibitionsData.exhibitionsArtResidencies}
                    />
                </div>
            )}

            {exhibitionsData?.exhibitionsAwards && (
                <div className={styles.containerLine}>
                    <h3>AWARDS AND PRIZES</h3>
                    {/* <ul>
            <li>DESTE Prize 2015</li>
          </ul> */}
                    <LinkifyText text={exhibitionsData.exhibitionsAwards} />
                </div>
            )}

            {exhibitionsData?.exhibitionsPublications && (
                <div className={styles.containerLine}>
                    <h3>PUBLICATIONS</h3>
                    {/* <ul>
            <li>
              <Link href="">Every website is a monument, Gloria Maria</Link>
            </li>
            <li>
              <Link href="">The Twilight Of The Idols, Cell Projects </Link>
            </li>
          </ul> */}
                    <LinkifyText
                        text={exhibitionsData.exhibitionsPublications}
                    />
                </div>
            )}

            {exhibitionsData?.exhibitionsCollaborations && (
                <div className={styles.containerLine}>
                    <h3>COLLABORATIONS</h3>
                    {/* <ul>
            <li>ACNE STUDIOS x Angelo Plessas</li>
          </ul> */}
                    <LinkifyText
                        text={exhibitionsData.exhibitionsCollaborations}
                    />
                </div>
            )}
            {exhibitionsData?.exhibitionsFellowship && (
                <div className={styles.containerLine}>
                    <h3>FELLOWSHIP</h3>
                    {/* <ul>0
            <li>I Was Raised on the Internet, MCA (Chicago)</li>
          </ul> */}
                    <LinkifyText text={exhibitionsData.exhibitionsFellowship} />
                </div>
            )}
        </div>
    )
}

export default Exhibitions
