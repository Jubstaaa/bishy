'use client'

import type { ReactElement } from 'react'

import { Input, TextArea } from '@bishy/ui/kit'
import {
    type Control,
    Controller,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'

import type { Outcome } from '@/features/forms/submit'

export type OutcomeMessages = Record<Exclude<Outcome, 'idle'>, string>

export function FormStatus({
    className,
    messages,
    outcome,
}: {
    className?: string
    messages: OutcomeMessages
    outcome: Outcome
}): null | ReactElement {
    return outcome === 'idle' ? null : (
        <p aria-live="polite" className={className} role="status">
            {messages[outcome]}
        </p>
    )
}

export function TextControl<Values extends FieldValues>({
    className,
    control,
    inputMode,
    label,
    name,
    rows,
    type = 'text',
}: {
    className?: string
    control: Control<Values>
    inputMode?: 'decimal' | 'numeric'
    label: string
    name: FieldPath<Values>
    rows?: number
    type?: 'email' | 'tel' | 'text' | 'url'
}): ReactElement {
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) =>
                rows === undefined ? (
                    <Input
                        className={className}
                        hint={fieldState.error?.message}
                        inputMode={inputMode}
                        inputRef={field.ref}
                        isInvalid={fieldState.invalid}
                        isRequired
                        label={label}
                        name={name}
                        onBlur={field.onBlur}
                        onChange={field.onChange}
                        type={type}
                        value={field.value}
                    />
                ) : (
                    <TextArea
                        className={className}
                        hint={fieldState.error?.message}
                        isInvalid={fieldState.invalid}
                        isRequired
                        label={label}
                        name={name}
                        onBlur={field.onBlur}
                        onChange={field.onChange}
                        rows={rows}
                        value={field.value}
                    />
                )
            }
        />
    )
}
