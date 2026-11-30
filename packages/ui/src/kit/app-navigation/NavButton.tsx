'use client'

import type { MouseEventHandler, ReactElement, ReactNode } from 'react'

import { Pressable } from 'react-aria-components'

import type { IconComponent } from '../utils/isReactComponent'

import { Tooltip } from '../tooltip/Tooltip'
import { cx } from '../utils/cx'

interface NavButtonProps {
    children?: ReactNode

    className?: string

    current?: boolean

    href?: string

    icon?: IconComponent

    label?: string

    onClick?: MouseEventHandler

    open?: boolean

    tooltipPlacement?: 'bottom' | 'left' | 'right' | 'top'
}

export const NavButton = ({
    children,
    className,
    current,
    href,
    icon: Icon,
    label,
    onClick,
    tooltipPlacement = 'right',
}: NavButtonProps): ReactElement => {
    const iconOnly = !children

    return (
        <Tooltip isDisabled={!label} placement={tooltipPlacement} title={label}>
            <Pressable>
                <a
                    aria-label={label}
                    className={cx(
                        'group/item relative flex w-full cursor-pointer items-center justify-center gap-1 rounded-md bg-ui-primary outline-focus-ring transition duration-100 ease-linear select-none hover:bg-primary_hover focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2',
                        current && 'bg-ui-secondary hover:bg-secondary_hover',
                        iconOnly ? 'size-9' : 'px-2 py-1.5',
                        className
                    )}
                    href={href}
                    onClick={onClick}>
                    {Icon && (
                        <Icon
                            aria-hidden="true"
                            className={cx(
                                'size-5 shrink-0 text-fg-quaternary transition-inherit-all group-hover/item:text-fg-quaternary_hover',
                                current && 'text-fg-quaternary_hover'
                            )}
                        />
                    )}

                    {children && (
                        <span
                            className={cx(
                                'px-0.5 text-sm font-semibold transition duration-100 ease-linear group-hover/item:text-secondary_hover',
                                current && 'text-secondary_hover'
                            )}>
                            {children}
                        </span>
                    )}
                </a>
            </Pressable>
        </Tooltip>
    )
}
