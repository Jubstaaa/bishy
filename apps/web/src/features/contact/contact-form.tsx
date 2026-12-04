'use client'

import type { Messages } from '@bishy/i18n'

import { Button } from '@bishy/ui/components/button'
import { type ReactElement, useState } from 'react'
import { type Resolver, useForm } from 'react-hook-form'

import type { ContactFormValues } from '@/features/contact/contact-fields'
import type { Outcome } from '@/features/forms/submit'

import { FormStatus, TextControl } from '@/features/forms/form-fields'

const FIELDS = [
    { name: 'fullName', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'tel' },
    { name: 'subject', type: 'text' },
] as const

const resolver: Resolver<ContactFormValues> = async (...args) => {
    const { contactResolver } =
        await import('@/features/contact/contact-fields')
    return contactResolver(...args)
}

export function ContactForm({
    apiUrl,
    messages,
}: {
    apiUrl: string
    messages: Messages['contact']
}): ReactElement {
    const [outcome, setOutcome] = useState<Outcome>('idle')
    const { control, formState, handleSubmit, reset } =
        useForm<ContactFormValues>({
            defaultValues: {
                email: '',
                fullName: '',
                message: '',
                phone: '',
                subject: '',
            },
            resolver,
        })

    const submit = handleSubmit(async values => {
        setOutcome('idle')
        const { submitContact } = await import('@/features/forms/submit')
        const result = await submitContact(apiUrl, values)
        setOutcome(result)
        if (result === 'sent') {
            reset()
        }
    })

    return (
        <form
            className="grid grid-cols-2 gap-5"
            noValidate
            onSubmit={event => void submit(event)}>
            {FIELDS.map(({ name, type }) => (
                <TextControl
                    className="col-span-full md:col-span-1"
                    control={control}
                    key={name}
                    label={messages[name]}
                    name={name}
                    type={type}
                />
            ))}
            <TextControl
                className="col-span-full"
                control={control}
                label={messages.message}
                name="message"
                rows={10}
            />
            <Button
                className="col-span-full h-12 w-full rounded-xl text-base"
                disabled={formState.isSubmitting}
                size="lg"
                type="submit">
                {messages.submit}
            </Button>
            <FormStatus
                className="col-span-full"
                messages={{
                    'rate-limited': messages.tooMany,
                    'rejected': messages.rejected,
                    'sent': messages.sent,
                    'unavailable': messages.unavailable,
                }}
                outcome={outcome}
            />
        </form>
    )
}
