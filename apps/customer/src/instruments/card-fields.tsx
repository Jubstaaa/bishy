import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import { TextFormField } from '@bishy/dashboard'

import { t } from '@/copy'
import {
    CVV_DIGITS,
    digits,
    EXPIRY_DIGITS,
    normalizeExpiry,
} from '@/instruments/card-schemas'

interface FieldProps<T extends FieldValues> {
    control: Control<T>
    name: FieldPath<T>
}

export function CvvField<T extends FieldValues>(props: FieldProps<T>) {
    return (
        <TextFormField
            {...props}
            autoComplete="cc-csc"
            inputMode="numeric"
            label={t('customer.cardFields.cvv')}
            maxLength={CVV_DIGITS}
            normalize={digits}
            type="password"
        />
    )
}

export function ExpiryField<T extends FieldValues>(props: FieldProps<T>) {
    return (
        <TextFormField
            {...props}
            autoComplete="cc-exp"
            inputMode="numeric"
            label={t('customer.cardFields.expiry')}
            maxLength={EXPIRY_DIGITS + 1}
            normalize={normalizeExpiry}
        />
    )
}
