'use client'

import type { ReactElement, ReactNode, Ref } from 'react'
import type { TextFieldProps as AriaTextFieldProps } from 'react-aria-components'

import { Eye, EyeOff, InfoCircle } from '@untitledui/icons'
import { useState } from 'react'
import {
    Button as AriaButton,
    Group as AriaGroup,
    Input as AriaInput,
    TextField as AriaTextField,
} from 'react-aria-components'

import type { IconComponent } from '../utils/isReactComponent'

import { cx } from '../utils/cx'
import { HintText } from './HintText'
import { Label } from './Label'

type InputSize = 'lg' | 'md' | 'sm'

const sizeStyles: Record<
    InputSize,
    { icon: string; input: string; trailing: string }
> = {
    lg: {
        icon: 'left-3.5 size-5',
        input: 'px-3.5 py-2.5 text-md',
        trailing: 'right-3.5',
    },
    md: {
        icon: 'left-3 size-5',
        input: 'px-3 py-2 text-md',
        trailing: 'right-3',
    },
    sm: {
        icon: 'left-3 size-4 stroke-[2.25px]',
        input: 'px-3 py-2 text-sm',
        trailing: 'right-3',
    },
}

const leadingPadding: Record<InputSize, string> = {
    lg: 'pl-10.5',
    md: 'pl-10',
    sm: 'pl-9',
}

export interface PasswordToggleLabels {
    hide: string
    show: string
}

interface PasswordToggleProps {
    className: string
    isVisible: boolean
    labels: PasswordToggleLabels
    onToggle: () => void
}

const PasswordToggle = ({
    className,
    isVisible,
    labels,
    onToggle,
}: PasswordToggleProps): ReactElement => {
    const ToggleIcon = isVisible ? EyeOff : Eye

    return (
        <AriaButton
            aria-label={isVisible ? labels.hide : labels.show}
            className={cx(
                'absolute flex cursor-pointer items-center justify-center text-fg-quaternary transition duration-100 ease-linear hover:text-fg-quaternary_hover focus:text-fg-quaternary_hover focus:outline-hidden',
                className
            )}
            onClick={onToggle}>
            <ToggleIcon className="size-4 stroke-[2.25px]" />
        </AriaButton>
    )
}

export interface InputProps extends AriaTextFieldProps {
    groupRef?: Ref<HTMLDivElement>
    hideRequiredIndicator?: boolean
    hint?: ReactNode
    icon?: IconComponent
    inputClassName?: string
    inputRef?: Ref<HTMLInputElement>
    label?: string
    passwordToggle?: PasswordToggleLabels
    placeholder?: string
    size?: InputSize
    wrapperClassName?: string
}

const groupClassName = ({
    isDisabled,
    isFocusWithin,
    isInvalid,
}: {
    isDisabled: boolean
    isFocusWithin: boolean
    isInvalid: boolean
}): string =>
    cx(
        'group/input relative flex w-full flex-row place-content-center place-items-center rounded-lg bg-ui-primary shadow-xs ring-1 ring-ui-primary transition-shadow duration-100 ease-linear ring-inset',
        isFocusWithin && !isDisabled && 'ring-2 ring-brand',
        isDisabled && 'cursor-not-allowed opacity-50',
        isInvalid && 'ring-error_subtle',
        isInvalid && isFocusWithin && 'ring-2 ring-error'
    )

export const Input = ({
    className,
    groupRef,
    hideRequiredIndicator,
    hint,
    icon: Icon,
    inputClassName,
    inputRef,
    label,
    passwordToggle,
    placeholder,
    size = 'md',
    type = 'text',
    wrapperClassName,
    ...props
}: InputProps): ReactElement => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false)
    const styles = sizeStyles[size]
    const isPassword = type === 'password' && passwordToggle !== undefined

    return (
        <AriaTextField
            aria-label={label ? undefined : placeholder}
            {...props}
            className={state =>
                cx(
                    'group flex h-max w-full flex-col items-start justify-start gap-1.5',
                    typeof className === 'function'
                        ? className(state)
                        : className
                )
            }>
            {({ isInvalid, isRequired }) => (
                <>
                    {label && (
                        <Label
                            isInvalid={isInvalid}
                            isRequired={!hideRequiredIndicator && isRequired}>
                            {label}
                        </Label>
                    )}
                    <AriaGroup
                        className={state =>
                            cx(groupClassName(state), wrapperClassName)
                        }
                        isInvalid={isInvalid}
                        ref={groupRef}>
                        {Icon && (
                            <Icon
                                className={cx(
                                    'pointer-events-none absolute text-fg-quaternary',
                                    styles.icon
                                )}
                            />
                        )}
                        <AriaInput
                            className={cx(
                                'm-0 w-full bg-transparent text-ui-primary ring-0 outline-hidden placeholder:text-placeholder autofill:rounded-lg autofill:text-ui-primary disabled:cursor-not-allowed',
                                styles.input,
                                Icon && leadingPadding[size],
                                (isInvalid || isPassword) && 'pr-9',
                                inputClassName
                            )}
                            placeholder={placeholder}
                            ref={inputRef}
                            type={isPasswordVisible ? 'text' : type}
                        />
                        {isInvalid && !isPassword && (
                            <InfoCircle
                                aria-hidden="true"
                                className={cx(
                                    'pointer-events-none absolute size-4 stroke-[2.25px] text-fg-error-secondary',
                                    styles.trailing
                                )}
                            />
                        )}
                        {isPassword && (
                            <PasswordToggle
                                className={styles.trailing}
                                isVisible={isPasswordVisible}
                                labels={passwordToggle}
                                onToggle={() => {
                                    setIsPasswordVisible(visible => !visible)
                                }}
                            />
                        )}
                    </AriaGroup>
                    {hint && <HintText isInvalid={isInvalid}>{hint}</HintText>}
                </>
            )}
        </AriaTextField>
    )
}
