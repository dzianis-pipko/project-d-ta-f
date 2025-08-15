import { Flex } from '@chakra-ui/react'
import styles from './InfoItem.module.scss'
import Link from 'next/link'
import cn from 'classnames'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

interface IProps {
    title: string
    info: string
    isLink: boolean
    isEmail: boolean
}

export const InfoItem = ({ title, info, isLink, isEmail }: IProps) => {
    const { isXs } = useBreakpoints()
    return (
        <Flex
            flexDir={isXs ? 'column' : 'row'}
            gap={32}
            alignItems={'flex-start'}
            justifyContent={'space-between'}
            pb={32}
            borderBottom={'1px solid #F2F2F2'}
            className={styles.infoItem}
        >
            <h4>{title}</h4>
            {!isLink && <p>{info}</p>}
            {isLink && !isEmail && (
                <Link className={cn(styles.link, styles.linkLine)} href={'#'}>
                    {info}
                </Link>
            )}
            {isLink && isEmail && (
                <Link className={styles.link} href={`mailto:${info}`}>
                    {info}
                </Link>
            )}
        </Flex>
    )
}
