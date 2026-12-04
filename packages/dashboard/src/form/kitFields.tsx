import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import { t } from '../copy'
import { TextFormField } from './fields'
import { digitsOnly } from './kitSchemas'

const PIN_LENGTH = 6
const OTP_LENGTH = 6
const PHONE_LENGTH = 10
const TCKN_LENGTH = 11
const CARD_DIGITS = 16
const CARD_GROUP = 4
const AMOUNT_MAX_CHARS = 9
const IBAN_MAX_CHARS = 26

interface KitFieldProps<T extends FieldValues> {
    control: Control<T>
    description?: string
    label: string
    name: FieldPath<T>
}

const keepDigits = (limit: number) => (text: string) =>
    digitsOnly(text).slice(0, limit)

const groupBy = (size: number) => (text: string) =>
    text.replaceAll(new RegExp(`(.{${size}})(?=.)`, 'g'), '$1 ')

export function AmountField<T extends FieldValues>(props: KitFieldProps<T>) {
    return (
        <TextFormField
            {...props}
            inputMode="decimal"
            maxLength={AMOUNT_MAX_CHARS}
            normalize={text => text.replaceAll(/[^\d.,]/g, '')}
        />
    )
}

export function CardNumberField<T extends FieldValues>(
    props: KitFieldProps<T>
) {
    return (
        <TextFormField
            {...props}
            autoComplete="cc-number"
            inputMode="numeric"
            maxLength={CARD_DIGITS + CARD_DIGITS / CARD_GROUP - 1}
            normalize={text =>
                groupBy(CARD_GROUP)(keepDigits(CARD_DIGITS)(text))
            }
        />
    )
}

export function IbanField<T extends FieldValues>(props: KitFieldProps<T>) {
    return (
        <TextFormField
            {...props}
            autoComplete="off"
            maxLength={IBAN_MAX_CHARS + IBAN_MAX_CHARS / CARD_GROUP}
            normalize={text =>
                groupBy(CARD_GROUP)(
                    text
                        .replaceAll(/[^\da-z]/gi, '')
                        .toUpperCase()
                        .slice(0, IBAN_MAX_CHARS)
                )
            }
        />
    )
}

export function OtpField<T extends FieldValues>({
    control,
    name,
}: Pick<KitFieldProps<T>, 'control' | 'name'>) {
    return (
        <TextFormField
            autoComplete="one-time-code"
            control={control}
            inputMode="numeric"
            label={t('dashboard.kit.otp.label')}
            maxLength={OTP_LENGTH}
            name={name}
            normalize={keepDigits(OTP_LENGTH)}
        />
    )
}

export function PhoneField<T extends FieldValues>(props: KitFieldProps<T>) {
    return (
        <TextFormField
            {...props}
            autoComplete="tel-national"
            inputMode="tel"
            maxLength={PHONE_LENGTH}
            normalize={keepDigits(PHONE_LENGTH)}
        />
    )
}

export function PinField<T extends FieldValues>({
    autoComplete = 'current-password',
    ...props
}: KitFieldProps<T> & {
    autoComplete?: 'current-password' | 'new-password' | 'off'
}) {
    return (
        <TextFormField
            {...props}
            autoComplete={autoComplete}
            inputMode="numeric"
            maxLength={PIN_LENGTH}
            normalize={keepDigits(PIN_LENGTH)}
            type="password"
        />
    )
}

export function TcknField<T extends FieldValues>(props: KitFieldProps<T>) {
    return (
        <TextFormField
            {...props}
            autoComplete="off"
            inputMode="numeric"
            maxLength={TCKN_LENGTH}
            normalize={keepDigits(TCKN_LENGTH)}
        />
    )
}
