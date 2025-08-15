import classNames from 'classnames'
import { FilterIcon } from '@/assets'
import styles from './FilterButton.module.scss'
import { Flex } from '@chakra-ui/react'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

interface IProps {
    onClick?: () => void
    isMenuOpen: boolean
}

export const FilterButton = ({ onClick, isMenuOpen }: IProps) => {
    const { isMobile } = useBreakpoints()
    const className = classNames(styles.button)

    const label = isMenuOpen ? 'HIDE FILTERS' : 'SHOW FILTERS'

    return (
        <button className={className} onClick={onClick}>
            <Flex
                h={18}
                justifyContent={'flex-start'}
                alignItems={'center'}
                gap={16}
            >
                <FilterIcon />
                {!isMobile && <span>{label}</span>}
            </Flex>
        </button>
    )
}
