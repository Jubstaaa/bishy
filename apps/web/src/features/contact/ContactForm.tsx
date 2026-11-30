'use client'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { type ReactElement, useState } from 'react'
import { useForm } from 'react-hook-form'

import {
    contactFormSchema,
    type ContactFormValues,
} from '@/features/contact/contactFields'
import { FormStatus, TextControl } from '@/features/forms/FormFields'
import { type Outcome, submitContact } from '@/features/forms/submit'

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
            className="grid grid-cols-2 gap-6"
            noValidate
            onSubmit={event => void submit(event)}>
            {FIELDS.map(({ name, type }) => (
                <TextControl
                    className="col-span-full md:col-span-1"
                    control={control}
                    key={name}
                    label={t(`contact.${name}`)}
                    name={name}
                    type={type}
                />
            ))}
            <TextControl
                className="col-span-full"
                control={control}
                label={t('contact.message')}
                name="message"
                rows={10}
            />
            <Button
                className="col-span-full w-full rounded-xl md:h-10"
                isDisabled={formState.isSubmitting}
                type="submit">
                {t('contact.submit')}
            </Button>
            <FormStatus
                className="col-span-full"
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
