import React from 'react'
import styles from './Checkbox.module.scss'
import cn from 'classnames'
import { Flex } from '@chakra-ui/react'
import { UseFormRegister } from 'react-hook-form'
import { CheckboxIcon } from '@/assets'

interface CheckboxProps {
    label?: string
    register: UseFormRegister<any>
    name: string
    isTrait?: boolean
}

const Checkbox: React.FC<CheckboxProps> = ({
    label,
    register,
    name,
    isTrait,
}) => {
    return (
        <label
            className={cn(
                styles.checkboxContainer,
                isTrait ? styles.checkboxContainerTrait : '',
            )}
        >
            <Flex alignItems={'center'}>
                <div className={styles.checkboxIconContainer}>
                    <input
                        type="checkbox"
                        className={styles.checkbox}
                        {...register(name)}
                        defaultChecked={false}
                    />
                    <span className={styles.checkmark}></span>
                    <span className={styles.checkboxIcon}>
                        <CheckboxIcon />
                    </span>
                </div>
                {label && <span className={styles.label}>{label}</span>}
            </Flex>

            {isTrait && <span className={styles.count}>584</span>}
        </label>
    )
}

export default Checkbox
