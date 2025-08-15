import styles from './NewsTabsSelector.module.scss'

interface IProps {
    tab: number
    setTab: (tab: number) => void
    tabs: string[]
}

export const NewsTabsSelector = ({ tabs, tab, setTab }: IProps) => {
    return (
        <div className={styles.container}>
            {tabs.map((text, index) => (
                <button
                    key={index}
                    className={tab === index ? styles.active : undefined}
                    onClick={() => setTab(index)}
                >
                    {text}
                </button>
            ))}
        </div>
    )
}
