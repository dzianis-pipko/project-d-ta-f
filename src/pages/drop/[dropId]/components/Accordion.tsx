import { useState } from 'react'
import { Flex } from '@chakra-ui/react'
import { MinusIcon, PlusIcon } from '@/assets'
import styles from './Accordion.module.scss'

interface IProps extends React.PropsWithChildren {
    title: string
}

export const Accordion = ({ title, children }: IProps) => {
    const [open, setOpen] = useState(false)

    return (
        <div className={styles.container}>
            <Flex
                onClick={() => setOpen((prev) => !prev)}
                justifyContent={'space-between'}
                alignItems={'center'}
                cursor={'pointer'}
                pb={open ? 11 : 0}
            >
                <h4 className={styles.title}>{title}</h4>
                {!open ? <PlusIcon /> : <MinusIcon />}
            </Flex>

            {open && children}
        </div>
    )
}
