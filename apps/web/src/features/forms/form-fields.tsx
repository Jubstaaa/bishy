'use client'

import type { ReactElement, ReactNode } from 'react'

import { Field, FieldError, FieldLabel } from '@bishy/ui/components/field'
import { Input } from '@bishy/ui/components/input'
import { Textarea } from '@bishy/ui/components/textarea'
import { useId } from 'react'
import {
    type Control,
    Controller,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'

import type { Outcome } from '@/features/forms/submit'

export type OutcomeMessages = Record<Exclude<Outcome, 'idle'>, string>

export const CONTROL = 'h-11 rounded-xl bg-background px-4 text-base md:text-sm'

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
        <p
            aria-live="polite"
            className={`rounded-xl px-4 py-3 text-sm ${outcome === 'sent' ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300' : 'bg-destructive/10 text-destructive'} ${className ?? ''}`}
            role="status">
            {messages[outcome]}
        </p>
    )
}

export function RequiredField({
    children,
    className,
    error,
    id,
    label,
}: {
    children: ReactNode
    className?: string
    error: string | undefined
    id: string
    label: string
}): ReactElement {
    return (
        <Field
            className={className}
            data-invalid={error === undefined ? undefined : true}>
            <FieldLabel htmlFor={id}>
                {label}
                <span aria-hidden className="text-primary">
                    *
                </span>
            </FieldLabel>
            {children}
            <FieldError>{error}</FieldError>
        </Field>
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
    const id = useId()
    return (
        <Controller
            control={control}
            name={name}
            render={({ field, fieldState }) => {
                const shared = {
                    ...field,
                    'aria-invalid': fieldState.invalid,
                    'aria-required': true,
                    id,
                }
                return (
                    <RequiredField
                        className={className}
                        error={fieldState.error?.message}
                        id={id}
                        label={label}>
                        {rows === undefined ? (
                            <Input
                                {...shared}
                                className={CONTROL}
                                inputMode={inputMode}
                                type={type}
                            />
                        ) : (
                            <Textarea
                                {...shared}
                                className="min-h-40 rounded-xl bg-background px-4 py-3 text-base md:text-sm"
                                rows={rows}
                            />
                        )}
                    </RequiredField>
                )
            }}
        />
    )
}
