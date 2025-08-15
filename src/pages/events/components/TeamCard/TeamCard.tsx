import { Flex } from '@chakra-ui/react'
import styles from './TeamCard.module.scss'
import { LinkRightIcon } from '@/assets'
import Link from 'next/link'
import Image from 'next/image'

interface IProps {
    avatar: string
    name: string
    profile: string
    isLink: boolean
}

export const TeamCard = ({ avatar, name, profile, isLink }: IProps) => {
    const cardContent = (
        <Flex flexDir={'row'} w={'100%'} alignItems={'center'} gap={16}>
            <Flex className={styles.avatarWrap}>
                <Image
                    className={styles.avatar}
                    src={avatar}
                    alt={name}
                    width={64}
                    height={64}
                />
            </Flex>
            <Flex className={styles.teamCardContent} flexDir={'column'} gap={4}>
                <Flex flexDir={'row'} alignItems={'center'} gap={4}>
                    <h3 className={styles.name}>{name}</h3>
                    {isLink && <LinkRightIcon />}
                </Flex>
                <p className={styles.profile}>{profile}</p>
            </Flex>
        </Flex>
    )
    return isLink ? (
        <Link className={styles.teamCardLink} href={'#'}>
            {cardContent}
        </Link>
    ) : (
        cardContent
    )
}
