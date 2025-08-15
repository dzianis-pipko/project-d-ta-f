import { Flex } from '@chakra-ui/react'
import Image from 'next/image'
import styles from './ActivityItem.module.scss'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

interface IActivityItem {
    id: number
    activityBadgeIcon: JSX.Element
    activityBadge: string
    activityImage: string
    activityTitle: string
    activityDate: string
    activityPrice: string
}

const ActivityItem = ({
    activityBadgeIcon,
    activityBadge,
    activityImage,
    activityTitle,
    activityDate,
    activityPrice,
}: IActivityItem) => {
    const { isMobile } = useBreakpoints()
    return (
        <Flex
            w={'100%'}
            justifyContent={'space-between'}
            gap={32}
            pt={isMobile ? 16 : 8}
            pb={isMobile ? 16 : 8}
            pl={isMobile ? 8 : 16}
            pr={isMobile ? 8 : 16}
            className={styles.activityItem}
        >
            {/* left */}
            <Flex gap={isMobile ? 8 : 32} alignItems={'center'}>
                {!isMobile && (
                    <Flex gap={8} alignItems={'center'} w={136}>
                        {activityBadgeIcon}
                        <span className={styles.activityBadge}>
                            {activityBadge}
                        </span>
                    </Flex>
                )}
                {/*  */}
                <Flex w={isMobile ? 56 : 60} p={isMobile ? 0 : 8}>
                    <Image
                        src={activityImage}
                        alt={'Activity Image'}
                        width={isMobile ? 56 : 44}
                        height={isMobile ? 56 : 44}
                        objectFit={'cover'}
                    />
                </Flex>
                {/*  */}
                <Flex
                    gap={8}
                    flexDirection={'column'}
                    justifyContent={'space-between'}
                >
                    {isMobile && (
                        <span className={styles.activityBadge}>
                            {activityBadge}
                        </span>
                    )}
                    <h3 className={styles.activityTitle}>{activityTitle}</h3>
                    <span className={styles.activityDate}>{activityDate}</span>
                </Flex>
            </Flex>
            {/* right */}
            <Flex alignItems={'center'}>
                <p className={styles.activityPrice}>{activityPrice}</p>
            </Flex>
        </Flex>
    )
}

export default ActivityItem
