'use client'

import type { ReactElement, ReactNode } from 'react'
import type {
    RadioFieldProps as AriaRadioFieldProps,
    RadioGroupProps as AriaRadioGroupProps,
} from 'react-aria-components'

import { createContext, useContext } from 'react'
import {
    RadioButton as AriaRadioButton,
    RadioField as AriaRadioField,
    RadioGroup as AriaRadioGroup,
} from 'react-aria-components'

import type { ControlSize } from '../form/ControlText'

import {
    ControlHint,
    ControlLabel,
    controlTextStyles,
} from '../form/ControlText'
import { cx } from '../utils/cx'

const RadioGroupContext = createContext<ControlSize>('sm')

interface RadioButtonBaseProps {
    className?: string
    isDisabled?: boolean
    isFocusVisible?: boolean
    isSelected?: boolean
    size?: ControlSize
}

export const RadioButtonBase = ({
    className,
    isDisabled,
    isFocusVisible,
    isSelected,
    size = 'sm',
}: RadioButtonBaseProps): ReactElement => (
    <div
        className={cx(
            'mt-0.5 flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded-full bg-ui-primary ring-1 ring-ui-primary ring-inset',
            size === 'md' && 'size-5',
            isSelected && 'bg-brand-solid ring-brand-solid',
            isDisabled && 'cursor-not-allowed opacity-50',
            isDisabled && !isSelected && 'bg-tertiary',
            isFocusVisible && 'outline-2 outline-offset-2 outline-focus-ring',
            className
        )}>
        <div
            className={cx(
                'size-1.5 rounded-full bg-fg-white opacity-0 transition-inherit-all',
                size === 'md' && 'size-2',
                isSelected && 'opacity-100'
            )}
        />
    </div>
)

interface RadioButtonProps extends Omit<AriaRadioFieldProps, 'children'> {
    hint?: ReactNode
    label: ReactNode
}

export const RadioButton = ({
    className,
    hint,
    label,
    ...props
}: RadioButtonProps): ReactElement => {
    const size = useContext(RadioGroupContext)

    return (
        <AriaRadioField
            {...props}
            className={state =>
                cx(
                    'relative flex flex-col gap-0.5',
                    state.isDisabled && 'cursor-not-allowed',
                    typeof className === 'function'
                        ? className(state)
                        : className
                )
            }>
            <AriaRadioButton
                className={cx(
                    'flex items-start',
                    controlTextStyles[size].root
                )}>
                {({ isDisabled, isFocusVisible, isSelected }) => (
                    <>
                        <RadioButtonBase
                            isDisabled={isDisabled}
                            isFocusVisible={isFocusVisible}
                            isSelected={isSelected}
                            size={size}
                        />
                        <ControlLabel size={size}>{label}</ControlLabel>
                    </>
                )}
            </AriaRadioButton>
            {hint && <ControlHint size={size}>{hint}</ControlHint>}
        </AriaRadioField>
    )
}

interface RadioGroupProps extends AriaRadioGroupProps {
    children: ReactNode
    size?: ControlSize
}

export const RadioGroup = ({
    children,
    className,
    size = 'sm',
    ...props
}: RadioGroupProps): ReactElement => (
    <RadioGroupContext.Provider value={size}>
        <AriaRadioGroup
            {...props}
            className={cx('flex flex-col gap-4', className as string)}>
            {children}
        </AriaRadioGroup>
    </RadioGroupContext.Provider>
)
