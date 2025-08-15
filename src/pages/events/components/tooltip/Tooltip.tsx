import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { CSSTransition } from 'react-transition-group'
import styles from './tooltip.module.scss'

interface TooltipProps {
    targetRefs: React.RefObject<HTMLElement>[]
    visible: boolean
    setVisible: (visible: boolean) => void
    children?: React.ReactNode
}

const TooltipSort: React.FC<TooltipProps> = ({
    targetRefs,
    visible,
    setVisible,
    children,
}) => {
    const [position, setPosition] = useState({ top: 0, left: 0 })
    const [mounted, setMounted] = useState(false)
    const tooltipRef = React.useRef<HTMLDivElement>(null)

    useEffect(() => {
        setMounted(true)

        const handleClickOutside = (event: MouseEvent) => {
            const eventTarget = event.target as Node | null
            const isOutside = targetRefs.every((ref) => {
                const target = ref.current
                return target && !target.contains(eventTarget)
            })
            if (
                isOutside &&
                !(eventTarget as HTMLElement).closest('.tooltip') &&
                !(
                    tooltipRef.current &&
                    tooltipRef.current.contains(eventTarget)
                )
            ) {
                setVisible(false)
            }
        }

        const handleScroll = () => {
            if (visible) {
                setVisible(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        window.addEventListener('scroll', handleScroll)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
            window.removeEventListener('scroll', handleScroll)
        }
    }, [targetRefs, setVisible, visible])

    useEffect(() => {
        if (visible) {
            const activeRef = targetRefs.find((ref) =>
                ref.current?.matches(':hover'),
            )
            if (activeRef && activeRef.current) {
                const rect = activeRef.current.getBoundingClientRect()
                setPosition({
                    top: rect.bottom + window.scrollY + 10,
                    left: rect.right + window.scrollX,
                })
            }
        }
    }, [targetRefs, visible])

    if (!mounted) {
        return null
    }

    return createPortal(
        <CSSTransition
            in={visible}
            timeout={300}
            classNames="tooltip-header"
            unmountOnExit
        >
            <div
                ref={tooltipRef}
                className={`${styles.tooltip}`}
                style={{
                    top: position.top,
                    left: position.left,
                    transform: 'translateX(-100%)',
                }}
            >
                {children}
            </div>
        </CSSTransition>,
        document.body,
    )
}

export default TooltipSort
