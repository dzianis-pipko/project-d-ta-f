import { useTranslation } from 'react-i18next'
import styles from './ArtistsHeader.module.scss'
import React from 'react'
import { Box, Flex } from '@chakra-ui/react'
import { LinkButton } from '@/components/Buttons/LinkButton/LinkButton'
import { useRouter } from 'next/router'

interface IDropsHeaderProps {
    count: number
}

const ArtistsHeader = ({ count }: IDropsHeaderProps) => {
    const { t } = useTranslation()
    const { push } = useRouter()

    return (
        <div className={styles.container}>
            <Flex
                flexDirection={'column'}
                justifyContent={'space-between'}
                width={'100%'}
            >
                <Flex>
                    <h1 className={styles.title}>{t('pages.artists.title')}</h1>
                    <div className={styles.count}>
                        <div>{count}</div>
                    </div>
                </Flex>

                <p className={styles.description}>
                    {t('pages.artists.description')}
                </p>
            </Flex>

            <Box className={styles.video}>
                {/* TODO: translate add url */}
                <LinkButton
                    onClick={() => push('/')}
                    label={'Application for Artists'}
                    style={'dark'}
                    isExternal
                />
            </Box>
        </div>
    )
}

export { ArtistsHeader }
