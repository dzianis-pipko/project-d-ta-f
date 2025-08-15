import styles from './ProcessCard.module.scss'
import React from 'react'
import { Flex } from '@chakra-ui/react'

interface ProcessCardProp {
    indicate: string
    text: string
}

export const ProcessCard = ({ indicate, text }: ProcessCardProp) => {
    return (
        <Flex className={styles.benefitCard} flexDir={'column'} gap={16}>
            <span>{indicate}</span>
            <p>{text}</p>
        </Flex>
    )
}
