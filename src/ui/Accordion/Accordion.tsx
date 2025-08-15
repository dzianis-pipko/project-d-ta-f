import React, { useEffect, useRef, useState } from 'react'
import styles from './Accordion.module.scss'
import { AccordionArrow } from '@/assets'

interface AccordionProps {
    title: string
    content: string
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [height, setHeight] = useState('0px')
    const contentRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (isOpen) {
            const contentEl = contentRef.current
            setHeight(`${contentEl?.scrollHeight}px`)
        } else {
            setHeight('0px')
        }
    }, [isOpen])

    const toggleAccordion = () => {
        setIsOpen(!isOpen)
    }

    return (
        <div className={styles.accordion}>
            <button
                className={`${styles.accordionTitle} ${isOpen ? styles.open : ''}`}
                onClick={toggleAccordion}
            >
                {title}
                <span className={isOpen ? styles.openArrow : styles.closeArrow}>
                    <AccordionArrow />
                </span>
            </button>
            <div
                className={styles.accordionContentWrapper}
                style={{ height: height }}
            >
                <div
                    ref={contentRef}
                    className={styles.accordionContent}
                    dangerouslySetInnerHTML={{ __html: content }}
                />
            </div>
        </div>
    )
}

export default Accordion
