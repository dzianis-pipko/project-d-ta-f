import React, { ReactNode, cloneElement, useEffect, ReactElement } from 'react'
import { UseFormRegister } from 'react-hook-form'
import { CollectionFormValues } from '@/pages/collections/index.page'
import styles from './SidebarFilters.module.scss'
import cn from 'classnames'
import clsx from 'clsx'
import { IconButton } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import { CrossMenuIcon, LogoIconRed } from '@/assets'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

interface ChildProps {
    register: UseFormRegister<CollectionFormValues>
}

interface SidebarFiltersProps {
    children: ReactNode
    isOpen: boolean
    isOpenCahge: () => void
    register: UseFormRegister<CollectionFormValues>
}

const SidebarFilters: React.FC<SidebarFiltersProps> = ({
    children,
    isOpen,
    isOpenCahge,
    register,
}) => {
    const router = useRouter()
    const { isMobile, isSmLg } = useBreakpoints()

    useEffect(() => {
        if (isMobile) {
            if (typeof document !== 'undefined') {
                document.body.style.overflow = isOpen ? 'hidden' : 'initial'
            }
        } else {
            if (typeof document !== 'undefined') {
                document.body.style.overflow = isOpen ? 'initial' : 'initial'
            }
        }
    }, [isOpen, isMobile, isSmLg])

    return (
        <div
            className={cn(
                styles.sidebarFilters,
                isOpen ? styles.sidebarFiltersOpen : styles.sidebarFiltersNone,
            )}
        >
            {isMobile && (
                <div className={clsx(styles.mobileContainer, styles['light'])}>
                    <div
                        onClick={() => {
                            router.push('/')
                            isOpenCahge()
                        }}
                    >
                        <LogoIconRed />
                    </div>

                    <IconButton
                        aria-label="Menu Button"
                        size="lg"
                        mr={2}
                        icon={<CrossMenuIcon />}
                        onClick={isOpenCahge}
                    />
                </div>
            )}
            <form>
                {React.Children.map(children, (child) => {
                    if (React.isValidElement(child)) {
                        return cloneElement(child as ReactElement<ChildProps>, {
                            register,
                        })
                    }
                    return null
                })}
            </form>
        </div>
    )
}

export default SidebarFilters
