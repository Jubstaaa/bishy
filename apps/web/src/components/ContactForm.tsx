'use client'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { type ReactElement, useState } from 'react'
import { useForm } from 'react-hook-form'

import { FormStatus, TextControl } from '@/components/form/shared'
import {
    contactFormSchema,
    type ContactFormValues,
} from '@/forms/contactFields'
import { type Outcome, submitContact } from '@/forms/submit'

const FIELDS = [
    { name: 'fullName', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'tel' },
    { name: 'subject', type: 'text' },
] as const

export function ContactForm({ apiUrl }: { apiUrl: string }): ReactElement {
    const t = getTranslator()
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
            resolver: zodResolver(contactFormSchema),
        })

    const submit = handleSubmit(async values => {
        setOutcome('idle')
        const result = await submitContact(apiUrl, values)
        setOutcome(result)
        if (result === 'sent') {
            reset()
        }
    })

    return (
        <form
            className="flex max-w-xl flex-col gap-4"
            noValidate
            onSubmit={event => void submit(event)}>
            {FIELDS.map(({ name, type }) => (
                <TextControl
                    control={control}
                    key={name}
                    label={t(`contact.${name}`)}
                    name={name}
                    type={type}
                />
            ))}
            <TextControl
                control={control}
                label={t('contact.message')}
                name="message"
                rows={5}
            />
            <Button isDisabled={formState.isSubmitting} type="submit">
                {t('contact.submit')}
            </Button>
            <FormStatus
                messages={{
                    'rate-limited': t('contact.tooMany'),
                    'rejected': t('contact.rejected'),
                    'sent': t('contact.sent'),
                    'unavailable': t('contact.unavailable'),
                }}
                outcome={outcome}
            />
        </form>
    )
}
