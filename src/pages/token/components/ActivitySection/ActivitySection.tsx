import { Box, Flex } from '@chakra-ui/react'
import styles from './ActivitySection.module.scss'
import ActivityItem from './components/ActivityItem/ActivityItem'
import {
    ListActivity,
    MintActivity,
    SaleActivity,
    TransferActivity,
} from '@/assets'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

import ActivityImage01 from '@/assets/artwork/activityImg-01.jpg'
import ActivityImage02 from '@/assets/artwork/activityImg-02.jpg'
import ActivityImage04 from '@/assets/artwork/activityImg-04.jpg'
import ActivityImage05 from '@/assets/artwork/activityImg-05.jpg'

const activityData = [
    {
        id: 1,
        activityBadgeIcon: <SaleActivity />,
        activityBadge: 'Sale',
        activityImage: ActivityImage01.src,
        activityTitle: 'CycleOfEndlessRebirths.com',
        activityDate: 'April 11, 2024 17:06',
        activityPrice: '0.8 ETH',
    },
    {
        id: 2,
        activityBadgeIcon: <TransferActivity />,
        activityBadge: 'Transfer',
        activityImage: ActivityImage02.src,
        activityTitle: 'CycleOfEndlessRebirths.com1',
        activityDate: 'February 27, 2024 08:14',
        activityPrice: '—',
    },
    {
        id: 3,
        activityBadgeIcon: <SaleActivity />,
        activityBadge: 'Sale',
        activityImage: ActivityImage01.src,
        activityTitle: 'CycleOfEndlessRebirths.com',
        activityDate: 'February 04, 2024 16:49',
        activityPrice: '1.001 ETH',
    },
    {
        id: 4,
        activityBadgeIcon: <ListActivity />,
        activityBadge: 'List',
        activityImage: ActivityImage04.src,
        activityTitle: 'CycleOfEndlessRebirths.com',
        activityDate: 'February 04, 2024 14:57',
        activityPrice: '1.001 ETH',
    },
    {
        id: 5,
        activityBadgeIcon: <SaleActivity />,
        activityBadge: 'Sale',
        activityImage: ActivityImage05.src,
        activityTitle: 'CycleOfEndlessRebirths.com1',
        activityDate: 'March 30, 2024 08:24',
        activityPrice: '0.8 ETH',
    },
    {
        id: 6,
        activityBadgeIcon: <MintActivity />,
        activityBadge: 'Mint',
        activityImage: ActivityImage05.src,
        activityTitle: 'CycleOfEndlessRebirths.com1',
        activityDate: 'March 27, 2024 20:56',
        activityPrice: '—',
    },
]

const ActivitySection = () => {
    const { isMobile, isSmLg } = useBreakpoints()
    return (
        <Box mt={isMobile ? 80 : isSmLg ? 80 : 128} w={'100%'}>
            <Flex w={'100%'} mb={32}>
                <h2 className={styles.activityAlfaTitle}>ACTIVITY</h2>
            </Flex>
            {/* content wrap */}
            <Flex w={'100%'} flexDirection={'column'}>
                {activityData.map((item) => (
                    <ActivityItem key={item.id} {...item} />
                ))}
            </Flex>
        </Box>
    )
}

export default ActivitySection
