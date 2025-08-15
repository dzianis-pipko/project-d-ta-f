import { useTranslation } from 'react-i18next'
import styles from './DropsHeader.module.scss'
import { Video } from '@/components/MainPageComponents/FeaturedDrop/components/Video/Video'
import React, { useMemo } from 'react'
import { Box, Flex } from '@chakra-ui/react'

interface IDropsHeaderProps {
    count: number
}

const DropsHeader = ({ count }: IDropsHeaderProps) => {
    const { t } = useTranslation()

    const options = useMemo(() => {
        return {
            poster: '/assets/drops/headerPoster.png',
            sources: [
                {
                    src: '',
                    type: 'video/mp4',
                    selected: true,
                },
            ],
            aspectRatio: '16:9',
            autoplay: 'muted',
            preload: 'auto',
        }
    }, [])

    return (
        <div className={styles.container}>
            <Flex flexDirection={'column'} width={'100%'}>
                <Flex>
                    <h1 className={styles.title}>{t('pages.drops.title')}</h1>
                    <div className={styles.count}>
                        <div>{count}</div>
                    </div>
                </Flex>

                <p className={styles.description}>
                    {t('pages.drops.description')}
                </p>
            </Flex>

            <Box className={styles.video}>
                <Video options={options} />
            </Box>
        </div>
    )
}

export { DropsHeader }
