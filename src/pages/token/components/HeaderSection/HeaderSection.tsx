import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { Flex } from '@chakra-ui/react'
// import styles from './HeaderSection.module.scss'
import HeaderSectionLeft from './components/HeaderSectionLeft/HeaderSectionLeft'
import HeaderSectionRight from './components/HeaderSectionRight/HeaderSectionRight'
import { Token } from '@/api/drops'

interface IHeaderSection {
    token: Token
}

const HeaderSection = ({ token }: IHeaderSection) => {
    const { isMobile, isSmLg } = useBreakpoints()

    return (
        <Flex
            gap={isMobile ? 32 : isSmLg ? 32 : 64}
            pt={isMobile ? 80 : 128}
            flexDirection={isMobile ? 'column' : 'row'}
        >
            <HeaderSectionLeft token={token} />
            <HeaderSectionRight token={token} />
        </Flex>
    )
}
export default HeaderSection
