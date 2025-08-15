import Image from 'next/image'
import styles from './PersoneCard.module.scss'
import { Box, Flex } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

interface IPersoneCardProps {
    image: string
    title: string
    preTitle?: string | null
    desc: string
}

export const PersoneCard = ({
    image,
    title,
    preTitle,
    desc,
}: IPersoneCardProps) => {
    const { isMobile, isSmLg } = useBreakpoints()

    return (
        <div className={styles.card}>
            <Flex flexDirection={'column'} w={'100%'}>
                <Box
                    className={styles.imageWrap}
                    mb={16}
                    // minH={isMobile ? 163 : 'auto'}
                    maxH={isSmLg ? 212 : isMobile ? '342' : 248}
                >
                    <Image
                        className={styles.image}
                        src={image}
                        alt="image persone"
                        width={248}
                        height={248}
                    />
                </Box>
                <Flex flexDirection={'column'} justifyContent={'flex-start'}>
                    <h4>{title}</h4>
                    {preTitle && <span>{preTitle}</span>}
                    <p>{desc}</p>
                </Flex>
            </Flex>
        </div>
    )
}
