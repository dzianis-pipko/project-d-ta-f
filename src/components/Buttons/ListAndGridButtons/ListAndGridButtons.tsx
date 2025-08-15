import { Flex } from '@chakra-ui/react'
import { IconButton } from '../IconButton/IconButton'

interface IListAndGridButtonsProps {
    onViewChange: (isGridView: boolean) => void
    isGridView: boolean
}

export const ListAndGridButtons = ({
    onViewChange,
    isGridView,
}: IListAndGridButtonsProps) => {
    return (
        <Flex gap={8}>
            <IconButton
                isActive={!isGridView}
                onClick={() => onViewChange(false)}
                isGridIcon={false}
            />
            <IconButton
                isActive={isGridView}
                onClick={() => onViewChange(true)}
                isGridIcon={true}
            />
        </Flex>
    )
}
