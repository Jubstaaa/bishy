'use client'

import type { ReactElement } from 'react'

import { FieldError, Input, Label, TextArea, TextField } from '@heroui/react'
import { Turnstile } from '@marsidev/react-turnstile'
import {
    type Control,
    Controller,
    type FieldPath,
    type FieldValues,
} from 'react-hook-form'

export type Outcome =
    'idle' | 'rate-limited' | 'sent' | 'unavailable' | 'verify-failed'

export type OutcomeMessages = Record<Exclude<Outcome, 'idle'>, string>

export function CaptchaSlot({
    armed,
    onToken,
    siteKey,
}: {
    armed: boolean
    onToken: (token: string) => void
    siteKey: string
}): ReactElement {
    return (
        <div className="min-h-[65px]">
            {armed ? (
                <Turnstile
                    onSuccess={onToken}
                    options={{ language: 'tr' }}
                    siteKey={siteKey}
                />
            ) : null}
        </div>
    )
}

export function FormStatus({
    messages,
    outcome,
}: {
    messages: OutcomeMessages
    outcome: Outcome
}): null | ReactElement {
    return outcome === 'idle' ? null : (
        <p aria-live="polite" role="status">
            {messages[outcome]}
        </p>
    )
}

export function HoneypotField(): ReactElement {
    return (
        <div aria-hidden className="absolute -start-[9999px]">
            <label>
                Fax
                <input
                    autoComplete="off"
                    name="faxNumber"
                    tabIndex={-1}
                    type="text"
                />
            </label>
        </div>
    )
}

export async function postForm(
    url: string,
    body: Record<string, unknown>
): Promise<Outcome> {
    try {
        const response = await fetch(url, {
            body: JSON.stringify(body),
            headers: { 'Content-Type': 'application/json' },
            method: 'POST',
        })
        return outcomeFor(response.status)
    } catch {
        return 'unavailable'
    }
}

export function TextControl<Values extends FieldValues>({
    control,
    inputMode,
    label,
    name,
    rows,
    type = 'text',
}: {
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
            render={({ field, fieldState }) => (
                <TextField
                    isInvalid={fieldState.invalid}
                    isRequired
                    name={name}
                    onChange={field.onChange}
                    type={type}
                    value={field.value}>
                    <Label>{label}</Label>
                    {rows === undefined ? (
                        <Input inputMode={inputMode} />
                    ) : (
                        <TextArea rows={rows} />
                    )}
                    <FieldError>{fieldState.error?.message}</FieldError>
                </TextField>
            )}
        />
    )
}

function outcomeFor(status: number): Outcome {
    if (status === 200) {
        return 'sent'
    }
    if (status === 429) {
        return 'rate-limited'
    }
    return status === 403 ? 'verify-failed' : 'unavailable'
}
