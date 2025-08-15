import styles from './SpecialProjectsHeader.module.scss'
import React from 'react'
import { Box, Flex } from '@chakra-ui/react'
import { LinkButton } from '@/components/Buttons/LinkButton/LinkButton'
import { useRouter } from 'next/router'

interface IDropsHeaderProps {
    count: number
}

const SpecialProjectsHeader = ({ count }: IDropsHeaderProps) => {
    const { push } = useRouter()

    return (
        <div className={styles.container}>
            <Flex
                flexDirection={'column'}
                justifyContent={'space-between'}
                width={'100%'}
            >
                <Flex>
                    {/* TODO: translate */}
                    <h1 className={styles.title}>Special Projects</h1>
                    <div className={styles.count}>
                        <div>{count}</div>
                    </div>
                </Flex>

                {/* TODO: translate */}
                <p className={styles.description}>
                    Collaborations, analytical deep-dives, and unique
                    opportunities fuelled by our curators and community.
                </p>
            </Flex>

            <Box className={styles.video}>
                {/* TODO: translate add url */}
                <LinkButton
                    onClick={() => push('/')}
                    label={'Become a Partner'}
                    style={'dark'}
                    isExternal
                />
            </Box>
        </div>
    )
}

export { SpecialProjectsHeader }
