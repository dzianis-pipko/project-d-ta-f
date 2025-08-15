import classNames from 'classnames'

import { Center } from '@chakra-ui/react'

import styles from './RadioButton.module.scss'

interface IRadioButtonProps {
    checked: boolean
    onChange: () => void
    className?: string
}

export const RadioButton = ({
    checked,
    onChange,
    className,
}: IRadioButtonProps) => {
    return (
        <div
            onClick={onChange}
            className={classNames(styles.container, className)}
        >
            <Center
                className={classNames(styles.radio, {
                    [styles.checked]: checked,
                })}
            >
                {checked && <div className={styles.innerCircle} />}
            </Center>
        </div>
    )
}
