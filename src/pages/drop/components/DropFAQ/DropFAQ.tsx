import styles from './DropFAQ.module.scss'
import { useState } from 'react'
import { MinusIcon, PlusIcon } from '@/assets'
import { Drop } from '@/api/drops'
import { useTranslate } from '@/utils/hooks/useTranslate'
import { Box } from '@chakra-ui/react'

interface IProps {
    faq: Drop['faq']
}

export const DropFAQ = ({ faq }: IProps) => {
    const { translate } = useTranslate()

    if (!faq || faq.length === 0) {
        return null
    }

    return (
        <div className={styles.container}>
            {faq.map((item, index) => (
                <DropFaqItem
                    key={index}
                    question={translate(item, 'title')}
                    answer={translate(item, 'text')}
                />
            ))}
        </div>
    )
}

interface DropFAQItemProps {
    question: string
    answer: string
}

const DropFaqItem = ({ question, answer }: DropFAQItemProps) => {
    const [open, setOpen] = useState(false)

    return (
        <div className={styles.item}>
            <div
                className={styles.question}
                onClick={() => {
                    setOpen((prev) => !prev)
                }}
            >
                <div>{question}</div>

                {!open ? <PlusIcon /> : <MinusIcon />}
            </div>

            <div
                style={{
                    maxHeight: open ? '1000px' : '0px',
                }}
                className={styles.answer}
            >
                <Box pt={'19px'}>{answer}</Box>
            </div>
        </div>
    )
}
