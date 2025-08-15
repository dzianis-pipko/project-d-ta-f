import React, { useState, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownFilter } from '@/assets'
import styles from './Spoiler.module.scss'
import { UseFormRegister } from 'react-hook-form'
import cn from 'classnames'
import useBreakpoints from '@/utils/hooks/useBreakpoints'
import { Flex } from '@chakra-ui/react'
import { CollectionFormValues } from '@/pages/collections/index.page'

interface SpoilerProps {
    title: string
    isItem?: boolean
    children: (props: {
        register: UseFormRegister<CollectionFormValues>
    }) => ReactNode
    register: UseFormRegister<CollectionFormValues>
}

const Spoiler: React.FC<SpoilerProps> = ({
    title,
    isItem,
    children,
    register,
}) => {
    const { isMobile } = useBreakpoints()
    const [isOpen, setIsOpen] = useState(true)

    const classNameIconExpanded = cn(styles.icon, { [styles.expanded]: isOpen })

    return (
        <div className={styles.spoiler}>
            <div
                className={cn(
                    styles.spoilerHeader,
                    isItem ? styles.spoilerHeaderItem : '',
                )}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{title}</span>
                {!isMobile && !isItem && (
                    <span className={classNameIconExpanded}>
                        <ArrowDownFilter />
                    </span>
                )}
                {!isMobile && isItem && (
                    <Flex className={styles.traitWrap}>
                        <span className={styles.traitCount}>3</span>
                        <span className={classNameIconExpanded}>
                            <ArrowDownFilter />
                        </span>
                    </Flex>
                )}
            </div>
            <motion.div
                initial={{ height: 'auto' }}
                animate={{ height: isOpen ? 'auto' : 0 }}
                transition={{ duration: 0.3 }}
                className={styles.spoilerContent}
            >
                <div
                    className={cn(
                        styles.spoilerContentWrapChildren,
                        isItem ? styles.spoilerContentWrapChildrenItem : '',
                    )}
                >
                    {children({ register })}
                </div>
            </motion.div>
        </div>
    )
}

export default Spoiler
