'use client'

import { getTranslator } from '@bishy/i18n'
import {
    Button,
    FieldError,
    Input,
    Label,
    TextArea,
    TextField,
} from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Turnstile } from '@marsidev/react-turnstile'
import { type ReactElement, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import {
    contactFormSchema,
    type ContactFormValues,
} from '@/forms/contactFields'

type Outcome =
    'idle' | 'rate-limited' | 'sent' | 'unavailable' | 'verify-failed'

const FIELDS = [
    { name: 'fullName', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'tel' },
    { name: 'subject', type: 'text' },
] as const

export function ContactForm({ siteKey }: { siteKey: string }): ReactElement {
    const t = getTranslator()
    const [token, setToken] = useState<string>()
    const [armed, setArmed] = useState(false)
    const [outcome, setOutcome] = useState<Outcome>('idle')
    const { control, handleSubmit } = useForm<ContactFormValues>({
        defaultValues: {
            email: '',
            fullName: '',
            message: '',
            phone: '',
            subject: '',
        },
        resolver: zodResolver(contactFormSchema),
    })

    const submit = handleSubmit(async values => {
        try {
            const response = await fetch('/api/contact', {
                body: JSON.stringify({ ...values, turnstileToken: token }),
                headers: { 'Content-Type': 'application/json' },
                method: 'POST',
            })
            setOutcome(outcomeFor(response.status))
        } catch {
            setOutcome('unavailable')
        }
    })

    const message: Record<Exclude<Outcome, 'idle'>, string> = {
        'rate-limited': t('contact.tooMany'),
        'sent': t('contact.sent'),
        'unavailable': t('contact.unavailable'),
        'verify-failed': t('contact.verifyFailed'),
    }

    return (
        <form
            className="flex max-w-xl flex-col gap-4"
            noValidate
            onFocusCapture={() => {
                setArmed(true)
            }}
            onSubmit={event => void submit(event)}>
            {FIELDS.map(({ name, type }) => (
                <Controller
                    control={control}
                    key={name}
                    name={name}
                    render={({ field, fieldState }) => (
                        <TextField
                            isInvalid={fieldState.invalid}
                            isRequired
                            name={name}
                            onChange={field.onChange}
                            type={type}
                            value={field.value}>
                            <Label>{t(`contact.${name}`)}</Label>
                            <Input />
                            <FieldError>{fieldState.error?.message}</FieldError>
                        </TextField>
                    )}
                />
            ))}
            <Controller
                control={control}
                name="message"
                render={({ field, fieldState }) => (
                    <TextField
                        isInvalid={fieldState.invalid}
                        isRequired
                        name="message"
                        onChange={field.onChange}
                        value={field.value}>
                        <Label>{t('contact.message')}</Label>
                        <TextArea rows={5} />
                        <FieldError>{fieldState.error?.message}</FieldError>
                    </TextField>
                )}
            />
            <HoneypotField />
            <CaptchaSlot armed={armed} onToken={setToken} siteKey={siteKey} />
            <Button isDisabled={token === undefined} type="submit">
                {t('contact.submit')}
            </Button>
            {outcome === 'idle' ? null : (
                <p aria-live="polite" role="status">
                    {message[outcome]}
                </p>
            )}
        </form>
    )
}

function CaptchaSlot({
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

function HoneypotField(): ReactElement {
    return (
        <div aria-hidden className="absolute -start-[9999px]">
            <label>
                Website
                <input
                    autoComplete="off"
                    name="website"
                    tabIndex={-1}
                    type="text"
                />
            </label>
        </div>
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
