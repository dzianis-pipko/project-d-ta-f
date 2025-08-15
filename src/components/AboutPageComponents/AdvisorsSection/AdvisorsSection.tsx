import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './AdvisorsSection.module.scss'
import React from 'react'
import { Flex } from '@chakra-ui/react'

import { PersoneCard } from '@/components/PersoneCard/PersoneCard'
import { TitleComponent } from '@/components/TitleComponent/TitleComponent'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { IAdvisors } from '@/api/advisors'

interface IAdvisorsSection {
    aboutAdvisors?: IAdvisors[]
}

const PlaceholderCard = () => <div className={styles.placeholder} />

export const AdvisorsSection = ({ aboutAdvisors }: IAdvisorsSection) => {
    const { isMobile } = useBreakpoints()

    const chunkedAdvisors: IAdvisors[][] = []
    if (aboutAdvisors) {
        for (let i = 0; i < aboutAdvisors.length; i += isMobile ? 2 : 4) {
            chunkedAdvisors.push(aboutAdvisors.slice(i, i + (isMobile ? 2 : 4)))
        }
    }

    if (aboutAdvisors?.length === 0) return null
    return (
        <div className={styles.container}>
            <ContentContainer>
                <Flex direction={'column'} w={'100%'}>
                    <TitleComponent title={'ADVISORS'} isButtonLink={false} />
                    <Flex direction={'column'} gap={isMobile ? 32 : 64}>
                        {chunkedAdvisors.map((chunk, chunkIndex) => {
                            const isLastChunk =
                                chunkIndex === chunkedAdvisors.length - 1

                            const placeholdersNeeded =
                                isLastChunk &&
                                chunk.length > 0 &&
                                chunk.length < (isMobile ? 2 : 4)
                                    ? (isMobile ? 2 : 4) - chunk.length
                                    : 0

                            return (
                                <Flex
                                    key={chunkIndex}
                                    // w={'100%'}
                                    justifyContent={'space-between'}
                                    gap={16}
                                >
                                    {chunk.map(
                                        ({
                                            id,
                                            previewImg,
                                            title,
                                            speciality,
                                            description,
                                        }) => (
                                            <div
                                                className={styles.item}
                                                key={id}
                                            >
                                                <PersoneCard
                                                    image={previewImg}
                                                    title={title}
                                                    preTitle={speciality}
                                                    desc={description}
                                                />
                                            </div>
                                        ),
                                    )}
                                    {Array.from({
                                        length: placeholdersNeeded,
                                    }).map((_, index) => (
                                        <PlaceholderCard
                                            key={`placeholder-${index}`}
                                        />
                                    ))}
                                </Flex>
                            )
                        })}
                    </Flex>
                </Flex>
            </ContentContainer>
        </div>
    )
}
