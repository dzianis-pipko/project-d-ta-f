import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import styles from './ServicesSections.module.scss'
import React from 'react'
import { Flex } from '@chakra-ui/react'
import { services } from '@/utils/aboutNewData'
import { TitleComponent } from '@/components/TitleComponent/TitleComponent'
import { ServicesCard } from '@/components/ServicesCard/ServicesCard'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

export const ServicesSections = () => {
    const { isMobile, isLg } = useBreakpoints()
    return (
        <div className={styles.container}>
            <ContentContainer>
                <Flex direction={'column'} w={'100%'}>
                    <TitleComponent title={'SERVICES'} isButtonLink={false} />
                    <Flex
                        flexDirection={isMobile ? 'column' : 'row'}
                        justifyContent={
                            isMobile ? 'flex-start' : 'space-between'
                        }
                        alignItems={isMobile ? 'center' : 'flex-start'}
                        gap={isLg ? 32 : 64}
                    >
                        {services.map((item) => {
                            return (
                                <ServicesCard
                                    key={item.id}
                                    Icon={item.Icon}
                                    title={item.title}
                                    subTitleOne={item.subTitleOne}
                                    subDescOne={item.subDescOne}
                                    subTitleTwo={item.subTitleTwo}
                                    subDescTwo={item.subDescTwo}
                                    subTitleThree={item.subTitleThree}
                                    subDescThree={item.subDescThree}
                                />
                            )
                        })}
                    </Flex>
                </Flex>
            </ContentContainer>
        </div>
    )
}
