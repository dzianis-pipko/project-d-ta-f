import { useTranslation } from 'react-i18next'
import styles from './DropFAQ.module.scss'
import { useState } from 'react'
import { MinusIcon, PlusIcon } from '@/assets'

interface IProps {
    faq?: {
        question: string
        answer: string
    }[]
}

export const DropFAQ = ({ faq }: IProps) => {
    const { t } = useTranslation()
    const _faq = faq || [
        {
            question: t('pages.drop.faqQuestions.question1'),
            answer: t('pages.drop.faqAnswers.answer1'),
        },
    ]

    return (
        <div className={styles.container}>
            {_faq.map((item, index) => (
                <DropFaqItem
                    key={index}
                    question={item.question}
                    answer={item.answer}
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
                    setOpen(!open)
                }}
            >
                <div>{question}</div>

                {!open ? <PlusIcon /> : <MinusIcon />}
            </div>

            <div
                style={{
                    maxHeight: open ? '1000px' : 0,
                }}
                className={styles.answer}
            >
                {answer}
            </div>
        </div>
    )
}
