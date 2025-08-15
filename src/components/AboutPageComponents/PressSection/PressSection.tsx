import styles from './PressSection.module.scss'
import React, { FC } from 'react'
import { Box, Flex } from '@chakra-ui/react'
import { TitleComponent } from '@/components/TitleComponent/TitleComponent'
import { PressCard } from '@/components/PressCard/PressCard'

import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { ICollection } from '@/api/collection'
import Link from 'next/link'

interface IPressSection {
    collectionData?: ICollection
}

export const PressSection: FC<IPressSection> = ({ collectionData }) => {
    const { isMobile } = useBreakpoints()

    return (
        <div className={styles.container}>
            {collectionData?.news && collectionData.news.length > 0 && (
                <Flex direction={'column'} w={'100%'}>
                    <TitleComponent title={'press'} isButtonLink={false} />
                    <Flex
                        flexDirection={isMobile ? 'column' : 'row'}
                        justifyContent={
                            isMobile ? 'flex-start' : 'space-between'
                        }
                        gap={isMobile ? 32 : 64}
                    >
                        <Flex flexDirection={'column'} gap={32}>
                            {collectionData?.news.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/news/${item.id}/${item.slug}`}
                                >
                                    <PressCard
                                        image={item.cover_image}
                                        title={item.title}
                                        date={item.start_at}
                                    />
                                    {isMobile && (
                                        <Box
                                            w={'100%'}
                                            h={0.5}
                                            background={'#D8D8D8'}
                                        ></Box>
                                    )}
                                </Link>
                            ))}
                        </Flex>
                    </Flex>
                </Flex>
            )}
        </div>
    )
}
