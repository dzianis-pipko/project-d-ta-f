import styles from './TabsSelector.module.scss'

interface TabsSelectorProps {
    tab: number
    setTab: (tab: number) => void
}

export const TabsSelector = ({ tab, setTab }: TabsSelectorProps) => {
    // TODO: translate
    const buttons = ['All', 'Upcoming', 'Current', 'Latest']

    return (
        <div className={styles.container}>
            {buttons.map((button, index) => (
                <button
                    key={index}
                    className={tab === index ? styles.active : undefined}
                    onClick={() => setTab(index)}
                >
                    {button}
                </button>
            ))}
        </div>
    )
}
