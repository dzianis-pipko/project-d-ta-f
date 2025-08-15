import React from 'react'
import { chakra, LayoutProps } from '@chakra-ui/react'

import { CheckboxIcon } from '@/assets'

import s from './styles.module.scss'
import cn from 'classnames'

interface SimpleCheckboxProps {
    isChecked: boolean
    onToggle: () => void
    w?: LayoutProps['w']
    h?: LayoutProps['h']
}

const CustomCheckbox: React.FC<SimpleCheckboxProps> = ({
    isChecked,
    onToggle,
    w = 16,
    h = 16,
}) => {
    return (
        <chakra.label
            display="flex"
            alignItems="center"
            justifyContent="center"
            cursor="pointer"
            border="1px solid"
            w={w}
            h={h}
            onClick={onToggle}
            className={cn(s.box, { [s.box_checked]: isChecked })}
        >
            {isChecked && <CheckboxIcon />}
        </chakra.label>
    )
}

export default CustomCheckbox
