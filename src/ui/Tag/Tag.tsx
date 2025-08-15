import React from 'react'
import styles from './Tag.module.scss'
import { UseFormRegister } from 'react-hook-form'

interface TagProps {
    name: string
    isSelected: boolean
    register: UseFormRegister<any>
    onClick?: () => void
}

const Tag: React.FC<TagProps> = ({ name, isSelected, register }) => {
    return (
        <label className={`${styles.tag} ${isSelected ? styles.selected : ''}`}>
            <input
                type="checkbox"
                {...register('genre')}
                value={name}
                defaultChecked={isSelected}
                style={{ display: 'none' }}
            />
            {name}
        </label>
    )
}

export default Tag
