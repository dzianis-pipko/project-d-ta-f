import classNames from 'classnames'
import { GridIcon, ListIcon } from '@/assets'
import styles from './IconButton.module.scss'
import { Flex } from '@chakra-ui/react'
import React from 'react'

interface IProps {
    onClick?: () => void
    isGridIcon: boolean
    isActive: boolean
}

export const IconButton = ({ onClick, isGridIcon, isActive }: IProps) => {
    const className = classNames(styles.button, { [styles.active]: isActive })

    return (
        <button className={className} onClick={onClick}>
            <Flex
                h={18}
                justifyContent={'сenter'}
                alignItems={'center'}
                gap={16}
            >
                {isGridIcon ? <GridIcon /> : <ListIcon />}
            </Flex>
        </button>
    )
}
