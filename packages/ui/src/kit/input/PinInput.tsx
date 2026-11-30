'use client'

import type { SlotProps } from 'input-otp'
import type { ReactElement } from 'react'

import { OTPInput, OTPInputContext, REGEXP_ONLY_DIGITS } from 'input-otp'
import { useContext, useId } from 'react'

import { cx } from '../utils/cx'
import { HintText } from './HintText'

type PinInputSize = 'lg' | 'md' | 'sm'

const slotStyles: Record<PinInputSize, string> = {
    lg: 'max-w-14 text-display-xs',
    md: 'max-w-12 text-xl',
    sm: 'max-w-10 text-md',
}

const MASK_CHARACTER = '•'

interface PinSlotProps {
    invalid: boolean
    mask: boolean
    size: PinInputSize
    slot: SlotProps
}

const PinSlot = ({ invalid, mask, size, slot }: PinSlotProps): ReactElement => {
    const { isFocused } = useContext(OTPInputContext)
    const isActive = isFocused && slot.isActive

    return (
        <div
            aria-hidden="true"
            className={cx(
                'relative flex aspect-square min-w-0 flex-1 items-center justify-center rounded-lg bg-ui-primary font-medium text-ui-primary shadow-xs ring-1 ring-ui-primary transition-[box-shadow] duration-100 ease-linear ring-inset',
                slotStyles[size],
                isActive && 'ring-2 ring-brand',
                invalid && 'ring-2 ring-error_subtle'
            )}
            data-slot>
            {slot.char ? (mask ? MASK_CHARACTER : slot.char) : null}
            {slot.hasFakeCaret && (
                <span className="pointer-events-none h-[1em] w-0.5 animate-caret-blink bg-fg-brand-primary" />
            )}
        </div>
    )
}

export type PinInputKind = 'pin' | 'sms'

interface PinInputProps {
    disabled?: boolean
    hint?: string
    invalid?: boolean
    kind: PinInputKind
    label: string
    length?: number
    name?: string
    onChange?: (value: string) => void
    onComplete?: () => void
    size?: PinInputSize
    value?: string
}

export const PinInput = ({
    disabled = false,
    hint,
    invalid = false,
    kind,
    label,
    length = 6,
    name,
    onChange,
    onComplete,
    size = 'md',
    value,
}: PinInputProps): ReactElement => {
    const id = useId()
    const hintId = `${id}-hint`
    const isPin = kind === 'pin'

    return (
        <div className="flex flex-col items-center gap-1.5">
            <label
                className="self-stretch text-sm font-medium text-ui-secondary"
                htmlFor={id}>
                {label}
            </label>
            <OTPInput
                aria-describedby={hint ? hintId : undefined}
                aria-invalid={invalid}
                autoComplete={isPin ? 'off' : 'one-time-code'}
                className="disabled:cursor-not-allowed"
                containerClassName={cx(
                    'flex w-full flex-row justify-center gap-2',
                    disabled && 'opacity-50'
                )}
                disabled={disabled}
                id={id}
                inputMode="numeric"
                maxLength={length}
                name={name}
                onChange={onChange}
                onComplete={onComplete}
                pattern={REGEXP_ONLY_DIGITS}
                render={({ slots }) => (
                    <div className="flex w-full justify-center gap-2">
                        {slots.map((slot, index) => (
                            <PinSlot
                                invalid={invalid}
                                key={index}
                                mask={isPin}
                                size={size}
                                slot={slot}
                            />
                        ))}
                    </div>
                )}
                type={isPin ? 'password' : 'text'}
                value={value}
            />
            {hint && (
                <HintText id={hintId} isInvalid={invalid}>
                    {hint}
                </HintText>
            )}
        </div>
    )
}
