import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import { TextFormField } from './fields'

const AUTOCOMPLETE = { otp: 'one-time-code', pin: 'new-password' } as const

export function CodeFormField<T extends FieldValues>({
    control,
    kind,
    label,
    name,
}: {
    control: Control<T>
    kind: keyof typeof AUTOCOMPLETE
    label: string
    name: FieldPath<T>
}) {
    return (
        <TextFormField
            autoComplete={AUTOCOMPLETE[kind]}
            control={control}
            inputMode="numeric"
            label={label}
            name={name}
            type={kind === 'pin' ? 'password' : 'text'}
        />
    )
}
