import styles from './BenefitCard.module.scss'
import React from 'react'
import { Flex } from '@chakra-ui/react'

interface BenefitCardProp {
    indicate: string
    text: string
}

export const BenefitCard = ({ indicate, text }: BenefitCardProp) => {
    return (
        <Flex className={styles.benefitCard} flexDir={'column'} gap={16}>
            <span>{indicate}</span>
            <p>{text}</p>
        </Flex>
    )
}
