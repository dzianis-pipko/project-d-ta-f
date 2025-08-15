import styles from './PressCard.module.scss'
import { Box, Center, Flex } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { LogoIconRed } from '@/assets'
import moment from 'moment'

interface IPressCardProps {
    image: string
    title: string
    date: string
}

export const PressCard = ({ /*image,*/ title, date }: IPressCardProps) => {
    const { isMobile } = useBreakpoints()

    return (
        <div className={styles.card}>
            <Flex flexDirection={'row'} gap={isMobile ? 32 : 64}>
                <Box className={styles.cardLeft}>
                    {/*TODO Поправить картинку когда появится*/}
                    <Center h={'100%'}>
                        <LogoIconRed />
                    </Center>

                    {/*<Image*/}
                    {/*    className={styles.image}*/}
                    {/*    src={image}*/}
                    {/*    alt="image persone"*/}
                    {/*    width={248}*/}
                    {/*    height={248}*/}
                    {/*/>*/}
                </Box>
                <Flex
                    className={styles.cardRight}
                    flexDirection={'column'}
                    justifyContent={'flex-start'}
                >
                    <h4>{title}</h4>
                    <span>{moment(date).format('MMMM D, YYYY')}</span>
                </Flex>
            </Flex>
        </div>
    )
}
