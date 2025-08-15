import { Box, Flex } from '@chakra-ui/react'
// import styles from './CuratorialSection.module.scss'
import CuratorialSectionLeft from './components/CuratorialSectionLeft/CuratorialSectionLeft'
/* import CuratorialSectionRight from './components/CuratorialSectionRight/CuratorialSectionRight' */
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { Token } from '@/api/drops'

interface ICuratorialSection {
    token: Token
}

const CuratorialSection = ({ token }: ICuratorialSection) => {
    const { isMobile, isSmLg } = useBreakpoints()
    return (
        <Box>
            <Flex
                w={'100%'}
                gap={isMobile ? 64 : isSmLg ? 32 : 64}
                flexDirection={isMobile ? 'column' : 'row'}
                pb={isMobile ? 64 : 128}
            >
                <CuratorialSectionLeft token={token} />
                {/*  <CuratorialSectionRight /> */}
            </Flex>
        </Box>
    )
}

export default CuratorialSection
