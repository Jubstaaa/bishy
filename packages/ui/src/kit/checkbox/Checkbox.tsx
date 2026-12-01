'use client'

import type { ReactElement, ReactNode } from 'react'
import type { CheckboxFieldProps as AriaCheckboxFieldProps } from 'react-aria-components'

import {
    CheckboxButton as AriaCheckboxButton,
    CheckboxField as AriaCheckboxField,
} from 'react-aria-components'

import type { ControlSize } from '../form/ControlText'

import { ControlHint, controlTextStyles } from '../form/ControlText'
import { ControlLabel } from '../form/ControlText'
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

interface CheckboxProps extends Omit<AriaCheckboxFieldProps, 'children'> {
    hint?: ReactNode
    label?: ReactNode
    size?: ControlSize
}

export const Checkbox = ({
    className,
    hint,
    label,
    size = 'sm',
    ...props
}: CheckboxProps): ReactElement => (
    <AriaCheckboxField
        {...props}
        className={state =>
            cx(
                'relative flex flex-col gap-0.5',
                state.isDisabled && 'cursor-not-allowed',
                typeof className === 'function' ? className(state) : className
            )
        }>
        <AriaCheckboxButton
            className={cx('flex items-start', controlTextStyles[size].root)}>
            {({ isDisabled, isFocusVisible, isIndeterminate, isSelected }) => (
                <>
                    <CheckboxBase
                        className={label ? 'mt-0.5' : undefined}
                        isDisabled={isDisabled}
                        isFocusVisible={isFocusVisible}
                        isIndeterminate={isIndeterminate}
                        isSelected={isSelected}
                        size={size}
                    />
                    {label && <ControlLabel size={size}>{label}</ControlLabel>}
                </>
            )}
        </AriaCheckboxButton>
        {hint && <ControlHint size={size}>{hint}</ControlHint>}
    </AriaCheckboxField>
)
