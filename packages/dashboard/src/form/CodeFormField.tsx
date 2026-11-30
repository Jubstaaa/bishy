import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import { PinInputField } from '@bishy/ui/kit'

const PIN_KIND = { otp: 'sms', pin: 'pin' } as const

export function CodeFormField<T extends FieldValues>({
    control,
    kind,
    label,
    name,
}: {
    control: Control<T>
    kind: keyof typeof PIN_KIND
    label: string
    name: FieldPath<T>
}) {
    return (
        <PinInputField
            control={control}
            kind={PIN_KIND[kind]}
            label={label}
            name={name}
        />
    )
}
