import type { ReactNode } from 'react'
import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@bishy/ui/components/input-otp'

import { PendingButton } from '../components/pending-button'
import { LabelledFormField } from '../form/fields'

const CODE_LENGTH = 6
const DIGITS_ONLY = '^\\d+$'

export function CodeField<T extends FieldValues>(props: {
    control: Control<T>
    label: string
    name: FieldPath<T>
}) {
    return (
        <LabelledFormField {...props}>
            {({ field, id, invalid }) => (
                <InputOTP
                    aria-invalid={invalid}
                    autoComplete="one-time-code"
                    containerClassName="justify-center"
                    id={id}
                    inputMode="numeric"
                    maxLength={CODE_LENGTH}
                    name={field.name}
                    onBlur={field.onBlur}
                    onChange={field.onChange}
                    pattern={DIGITS_ONLY}
                    ref={field.ref}
                    value={typeof field.value === 'string' ? field.value : ''}>
                    <InputOTPGroup>
                        {Array.from({ length: CODE_LENGTH }, (_, index) => (
                            <InputOTPSlot
                                aria-invalid={invalid}
                                className="size-11 text-base"
                                index={index}
                                key={index}
                            />
                        ))}
                    </InputOTPGroup>
                </InputOTP>
            )}
        </LabelledFormField>
    )
}

export function SubmitButton({
    children,
    isPending,
}: {
    children: ReactNode
    isPending: boolean
}) {
    return (
        <PendingButton
            className="w-full"
            isPending={isPending}
            size="lg"
            type="submit">
            {children}
        </PendingButton>
    )
}
