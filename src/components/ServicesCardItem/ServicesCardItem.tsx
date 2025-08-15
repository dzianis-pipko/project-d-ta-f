import styles from './ServicesCardItem.module.scss'
import { Flex } from '@chakra-ui/react'

interface IServicesCardItemProps {
    title: string
    desc: string
}

export const ServicesCardItem = ({ title, desc }: IServicesCardItemProps) => {
    return (
        <Flex flexDirection={'column'} gap={16} className={styles.cardItem}>
            <span>{title}</span>
            <p>{desc}</p>
        </Flex>
    )
}
