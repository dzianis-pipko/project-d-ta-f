import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import { Footer } from '@/components/Footer/Footer'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import styles from './HelpCenter.module.scss'
import { Accordion } from '@/ui/Accordion'
import { useRef } from 'react'
import { data } from './const'
import { getNewsById } from '@/api/news'

const HelpCenter = () => {
    const contentRefs = useRef<(HTMLLIElement | null)[]>([])

    const scrollToContent = (index: number) => {
        const element = contentRefs.current[index]
        if (element) {
            const yOffset = -80
            const y =
                element.getBoundingClientRect().top +
                window.pageYOffset +
                yOffset
            window.scrollTo({ top: y, behavior: 'smooth' })
        }
    }

    return (
        <div>
            <HeaderNavigation mode={'light'} />
            <ContentContainer>
                <div className={styles.container}>
                    <div className={styles.inner}>
                        <h1 className={styles.title}>Help Center</h1>
                        <div className={styles.content}>
                            <nav className={styles.nav}>
                                <ul className={styles.list}>
                                    {data.map((item, index) => (
                                        <li
                                            key={index}
                                            className={styles.item}
                                            onClick={() =>
                                                scrollToContent(index)
                                            }
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <div>{item.icon}</div>
                                            <h2>{item.title}</h2>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                            <ul className={styles.contentList}>
                                {data.map((item, index) => (
                                    <li
                                        key={item.id}
                                        className={styles.contentItem}
                                        ref={(el: HTMLLIElement | null) => {
                                            if (el)
                                                contentRefs.current[index] = el
                                        }}
                                    >
                                        <h3 className={styles.contentItemTitle}>
                                            {item.title}
                                        </h3>
                                        <ul className={styles.contentItemList}>
                                            {item.content.map(
                                                (contentItem, contentIndex) => (
                                                    <li
                                                        key={contentIndex}
                                                        className={
                                                            styles.contentItemAccordion
                                                        }
                                                    >
                                                        <Accordion
                                                            title={
                                                                contentItem.title
                                                            }
                                                            content={
                                                                contentItem.content
                                                            }
                                                        />
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className={styles.info}>
                            <span>LAST UPDATED APRIL 30, 2024</span>
                            <p>
                                If you cannot find the answer you are looking
                                for, please contact us by e-mail at
                                support@taex.com
                            </p>
                        </div>
                    </div>
                </div>
            </ContentContainer>
            <Footer mode={'light'} />
        </div>
    )
}

export default HelpCenter

export async function getServerSideProps() {
    try {
        const newsItem = await getNewsById(Number(50))

        return {
            props: {
                newsItem,
            },
        }
    } catch (error) {
        console.error('Error fetching data:', error)

        return {
            props: {
                newsItem: null,
                error: 'Failed to fetch data',
            },
        }
    }
}
