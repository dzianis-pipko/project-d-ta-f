import styles from './TabsSelector.module.scss'

interface TabsSelectorProps {
    tab: number
    setTab: React.Dispatch<React.SetStateAction<number>>
    activeKeys: string[]
}

export const alphabet = [
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
    '#',
]

export const TabsSelector = ({
    tab,
    setTab,
    activeKeys,
}: TabsSelectorProps) => {
    const handleTabClick = (index: number) => {
        setTab((prevTab) => (prevTab === index ? -1 : index))
    }

    return (
        <div className={styles.container}>
            {alphabet.map((letter, index) => (
                <button
                    key={index}
                    className={tab === index ? styles.active : styles.noActive}
                    onClick={
                        activeKeys.includes(letter)
                            ? () => handleTabClick(index)
                            : undefined
                    }
                    disabled={!activeKeys.includes(letter)}
                >
                    {letter}
                </button>
            ))}
        </div>
    )
}
