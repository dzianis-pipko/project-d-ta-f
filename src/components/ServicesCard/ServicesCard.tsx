import styles from './ServicesCard.module.scss'
import { Flex } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { ComponentType, useState } from 'react'
import { ServicesCardItem } from '../ServicesCardItem/ServicesCardItem'

interface IServicesCardProps {
    Icon: ComponentType
    title: string
    subTitleOne: string
    subDescOne: string
    subTitleTwo: string
    subDescTwo: string
    subTitleThree: string
    subDescThree: string
}

export const ServicesCard = ({
    Icon,
    title,
    subTitleOne,
    subDescOne,
    subTitleTwo,
    subDescTwo,
    subTitleThree,
    subDescThree,
}: IServicesCardProps) => {
    const { isMobile } = useBreakpoints()
    const [isHovered, setIsHovered] = useState(false)

    return (
        <div
            className={styles.card}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Flex flexDirection={'column'} gap={isMobile ? 32 : 64}>
                <Flex flexDirection={'column'} gap={24}>
                    <Icon />
                    <h5>{title}</h5>
                    <div
                        className={`${styles.line} ${isHovered ? styles.lineActive : ''}`}
                        style={{
                            animation: isHovered
                                ? 'fillLine 0.3s forwards'
                                : 'emptyLine 0.3s forwards',
                        }}
                    ></div>
                </Flex>
                <Flex flexDirection={'column'} gap={isMobile ? 40 : 64}>
                    <ServicesCardItem title={subTitleOne} desc={subDescOne} />
                    <ServicesCardItem title={subTitleTwo} desc={subDescTwo} />
                    <ServicesCardItem
                        title={subTitleThree}
                        desc={subDescThree}
                    />
                </Flex>
            </Flex>
        </div>
    )
}
