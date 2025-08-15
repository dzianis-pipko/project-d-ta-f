import { ArrowDown, LogoIconRed } from '@/assets'
import styles from './Press.module.scss'
import { useState } from 'react'
import { News } from '@/api/news'
import moment from 'moment'
import Link from 'next/link'

const Press = ({ news }: { news: News[] }) => {
    const [expanded, setExpanded] = useState(false)

    const handleToggleExpand = () => {
        setExpanded(!expanded)
    }

    const visibleItems = !expanded ? news.slice(0, 2) : news

    return (
        <>
            <ul className={styles.list}>
                {visibleItems.map((item, index) => (
                    <li key={index}>
                        <Link
                            href={`/news/${item.id}`}
                            className={styles.article}
                        >
                            <div className={styles.imgWrapper}>
                                <LogoIconRed />
                            </div>
                            <div className={styles.content}>
                                <p>{item.title}</p>
                                <h4>
                                    {moment(item.start_at).format(
                                        'MMMM D, YYYY',
                                    )}
                                </h4>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
            {news.length > 2 && (
                <button
                    className={styles.showMoreButton}
                    onClick={handleToggleExpand}
                >
                    {expanded ? 'Show Less' : 'Show More'}
                    <div
                        aria-label={expanded ? 'show less' : 'show more'}
                        style={{
                            width: '24px',
                            height: '24px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            transform: expanded
                                ? 'rotate(180deg)'
                                : 'rotate(0deg)',
                            transition: 'transform 0.3s ease',
                        }}
                    >
                        <ArrowDown />
                    </div>
                </button>
            )}
        </>
    )
}

export default Press
