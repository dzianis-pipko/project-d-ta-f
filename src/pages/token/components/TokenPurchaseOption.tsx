import { Flex } from '@chakra-ui/react'
import { RadioButton } from '@/components/RadioButton/RadioButton'
import styles from './TokenPurchaseOption.module.scss'
import classNames from 'classnames'
import { Token } from '@/api/drops'

interface IProps {
    checked: boolean
    onChange?: () => void
    label: string
    price: string | number
    disabled?: boolean
    token: Token
}

export const TokenPurchaseOption = ({
    checked,
    onChange,
    label,
    price,
    disabled,
    token,
}: IProps) => {
    return (
        <div
            onClick={onChange}
            className={classNames(
                styles.container,
                disabled && styles.disabled,
            )}
        >
            <Flex gap={'16px'} alignItems={'center'}>
                {!disabled && onChange && (
                    <RadioButton checked={checked} onChange={onChange} />
                )}

                <div className={styles.label}>{label}</div>
            </Flex>
            <div className={styles.price}>
                {price} {token.type === 'OLD' ? 'DAI' : 'ETH'}
            </div>
        </div>
    )
}
