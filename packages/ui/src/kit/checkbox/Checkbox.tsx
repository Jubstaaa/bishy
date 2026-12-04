'use client'

import type { ReactElement } from 'react'

import type { ControlSize } from '../form/controlSize'

import { cx } from '../utils/cx'

export interface CheckboxBaseProps {
    className?: string
    isDisabled?: boolean
    isFocusVisible?: boolean
    isIndeterminate?: boolean
    isSelected?: boolean
    size?: ControlSize
}

const MARK_CLASS =
    'pointer-events-none absolute text-fg-white opacity-0 transition-inherit-all'

export const CheckboxBase = ({
    className,
    isDisabled,
    isFocusVisible = false,
    isIndeterminate,
    isSelected,
    size = 'sm',
}: CheckboxBaseProps): ReactElement => {
    const isMarked = Boolean(isSelected) || Boolean(isIndeterminate)
    const markSize = size === 'md' ? 'size-3.5' : 'size-3'

    return (
        <div
            className={cx(
                'relative flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded bg-ui-primary ring-1 ring-ui-primary ring-inset',
                size === 'md' && 'size-5 rounded-md',
                isMarked && 'bg-brand-solid ring-brand-solid',
                isDisabled && 'cursor-not-allowed opacity-50',
                isDisabled && !isMarked && 'bg-tertiary',
                isFocusVisible &&
                    'outline-2 outline-offset-2 outline-focus-ring',
                className
            )}>
            <svg
                aria-hidden="true"
                className={cx(
                    MARK_CLASS,
                    markSize,
                    isIndeterminate && 'opacity-100'
                )}
                fill="none"
                viewBox="0 0 14 14">
                <path
                    d="M2.91675 7H11.0834"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
            <svg
                aria-hidden="true"
                className={cx(
                    MARK_CLASS,
                    markSize,
                    isSelected && !isIndeterminate && 'opacity-100'
                )}
                fill="none"
                viewBox="0 0 14 14">
                <path
                    d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
            </svg>
        </div>
    )
}
