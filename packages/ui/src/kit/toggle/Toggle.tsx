'use client'

import type { ReactElement, ReactNode } from 'react'
import type { SwitchFieldProps as AriaSwitchFieldProps } from 'react-aria-components'

import {
    SwitchButton as AriaSwitchButton,
    SwitchField as AriaSwitchField,
} from 'react-aria-components'

import type { ControlSize } from '../form/ControlText'

import {
    ControlHint,
    ControlLabel,
    controlTextStyles,
} from '../form/ControlText'
import { cx } from '../utils/cx'

const trackStyles: Record<
    ControlSize,
    { on: string; root: string; thumb: string }
> = {
    md: { on: 'translate-x-5', root: 'h-6 w-11 p-0.5', thumb: 'size-5' },
    sm: { on: 'translate-x-4', root: 'h-5 w-9 p-0.5', thumb: 'size-4' },
}

interface ToggleBaseProps {
    className?: string
    isDisabled?: boolean
    isFocusVisible?: boolean
    isHovered?: boolean
    isSelected?: boolean
    size?: ControlSize
}

const ToggleBase = ({
    className,
    isDisabled,
    isFocusVisible,
    isHovered,
    isSelected,
    size = 'sm',
}: ToggleBaseProps): ReactElement => {
    const track = trackStyles[size]

    return (
        <div
            className={cx(
                'shrink-0 cursor-pointer rounded-full bg-tertiary ring-[0.5px] ring-ui-secondary outline-focus-ring transition duration-150 ease-linear ring-inset',
                isSelected && 'bg-brand-solid',
                isSelected && isHovered && 'bg-brand-solid_hover',
                isDisabled && 'cursor-not-allowed opacity-50',
                isFocusVisible && 'outline-2 outline-offset-2',
                track.root,
                className
            )}>
            <div
                className={cx(
                    'rounded-full bg-fg-white shadow-sm transition-transform duration-150 ease-in-out',
                    track.thumb,
                    isSelected && track.on
                )}
            />
        </div>
    )
}

interface ToggleProps extends Omit<AriaSwitchFieldProps, 'children'> {
    hint?: ReactNode
    label: string
    size?: ControlSize
}

export const Toggle = ({
    className,
    hint,
    label,
    size = 'sm',
    ...props
}: ToggleProps): ReactElement => (
    <AriaSwitchField
        {...props}
        className={state =>
            cx(
                'relative flex w-max max-w-full flex-col gap-0.5',
                state.isDisabled && 'cursor-not-allowed',
                typeof className === 'function' ? className(state) : className
            )
        }>
        <AriaSwitchButton
            className={cx('flex items-start', controlTextStyles[size].root)}>
            {({ isDisabled, isFocusVisible, isHovered, isSelected }) => (
                <>
                    <ToggleBase
                        isDisabled={isDisabled}
                        isFocusVisible={isFocusVisible}
                        isHovered={isHovered}
                        isSelected={isSelected}
                        size={size}
                    />
                    <ControlLabel size={size}>{label}</ControlLabel>
                </>
            )}
        </AriaSwitchButton>
        {hint && <ControlHint size={size}>{hint}</ControlHint>}
    </AriaSwitchField>
)
