'use client'

import React, { PropsWithChildren } from 'react'
import classNames from 'classnames'
import styles from './Tooltip.module.scss'
import {
    useFloating,
    autoUpdate,
    offset,
    flip,
    shift,
    useHover,
    useFocus,
    useDismiss,
    useRole,
    useInteractions,
    useMergeRefs,
    FloatingPortal,
} from '@floating-ui/react'

interface TooltipOptions {
    initialOpen?: boolean
    placement?:
        | 'top'
        | 'right'
        | 'bottom'
        | 'left'
        | 'bottom-start'
        | 'bottom-end'
        | 'top-start'
        | 'top-end'
    open?: boolean
    onOpenChange?: (open: boolean) => void
}

const TOOLTIP_OFFSET = 8

export function useTooltip({
    initialOpen = false,
    placement = 'bottom-start',
    open: controlledOpen,
    onOpenChange: setControlledOpen,
}: TooltipOptions) {
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(initialOpen)
    const open = controlledOpen ?? uncontrolledOpen
    const setOpen = setControlledOpen ?? setUncontrolledOpen

    const data = useFloating({
        placement,
        open,
        onOpenChange: setOpen,
        whileElementsMounted: autoUpdate,
        middleware: [
            offset(TOOLTIP_OFFSET),
            flip({
                crossAxis: placement.includes('-'),
                fallbackAxisSideDirection: 'start',
                padding: 5,
            }),
            shift({ padding: 5 }),
        ],
    })

    const context = data.context

    const hover = useHover(context, {
        move: false,
        enabled: controlledOpen == null,
    })
    const focus = useFocus(context, {
        enabled: controlledOpen == null,
    })
    const dismiss = useDismiss(context)
    const role = useRole(context, { role: 'tooltip' })

    const interactions = useInteractions([hover, focus, dismiss, role])

    return React.useMemo(
        () => ({
            open,
            setOpen,
            ...interactions,
            ...data,
            placement: data.placement,
        }),
        [open, setOpen, interactions, data],
    )
}

type ContextType = ReturnType<typeof useTooltip> | null

const TooltipContext = React.createContext<ContextType>(null)

export const useTooltipContext = () => {
    const context = React.useContext(TooltipContext)

    if (context == null) {
        throw new Error('Tooltip components must be wrapped in <Tooltip />')
    }

    return context
}

export function Tooltip({
    children,
    ...options
}: PropsWithChildren<TooltipOptions>) {
    const tooltip = useTooltip(options)
    return (
        <TooltipContext.Provider value={tooltip}>
            {children}
        </TooltipContext.Provider>
    )
}

Tooltip.Trigger = React.forwardRef<HTMLElement, React.HTMLProps<HTMLElement>>(
    function TooltipTrigger({ children, ...props }, propRef) {
        const context = useTooltipContext()
        const childrenRef = (children as any).ref
        const ref = useMergeRefs([
            context.refs.setReference,
            propRef,
            childrenRef,
        ])

        if (!React.isValidElement(children)) {
            throw new Error(
                'TooltipTrigger must be passed a valid React element',
            )
        }

        return React.cloneElement(
            children,
            context.getReferenceProps({
                ref,
                ...props,
                ...children.props,
                'data-state': context.open ? 'open' : 'closed',
            }),
        )
    },
)

Tooltip.Content = React.forwardRef<
    HTMLDivElement,
    React.HTMLProps<HTMLDivElement>
>(function TooltipContent({ style, className, children, ...props }, propRef) {
    const { open, context, getFloatingProps, floatingStyles, placement } =
        useTooltipContext()
    const ref = useMergeRefs([context.refs.setFloating, propRef])

    if (!open) return null

    return (
        <FloatingPortal>
            <div
                ref={ref}
                style={{
                    ...floatingStyles,
                    ...style,
                }}
                role="tooltip"
                data-placement={placement}
                className={classNames(styles.tooltip, className)}
                {...getFloatingProps(props)}
            >
                <div className={styles.content}>{children}</div>
            </div>
        </FloatingPortal>
    )
})
