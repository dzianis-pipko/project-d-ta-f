import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import { Box } from '@chakra-ui/react'
import { ContentContainer } from '@/components/ContentContainer/ContentContainer'
import React from 'react'
import { SpecialProjectsHeader } from '@/components/SpecialProjectsPage/SpecialProjectsHeader/SpecialProjectsHeader'
import { SpecialProjectsSection } from '@/components/MainPageComponents/SpecialProjectsSection/SpecialProjectsSection'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { SpecialProjectsSectionMobile } from '@/components/MainPageComponents/SpecialProjectsSection/SpecialProjectsSectionMobile'

function SpecialProjects() {
    const { isMobile } = useBreakpoints()

    return (
        <>
            <HeaderNavigation mode={'light'} />
            <ContentContainer>
                <Box pt={isMobile ? 113 : '129px'} width={'100%'}>
                    <SpecialProjectsHeader count={3} />
                </Box>
            </ContentContainer>

            {isMobile ? (
                <SpecialProjectsSectionMobile noTitle />
            ) : (
                <SpecialProjectsSection noTitle />
            )}

            <Footer mode={'dark'} />
        </>
    )
}

export default SpecialProjects
