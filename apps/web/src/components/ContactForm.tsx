'use client'

import { getTranslator } from '@bishy/i18n'
import { Button } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { type ReactElement, useState } from 'react'
import { useForm } from 'react-hook-form'

import {
    CaptchaSlot,
    FormStatus,
    HoneypotField,
    type Outcome,
    postForm,
    TextControl,
} from '@/components/form/shared'
import {
    contactFormSchema,
    type ContactFormValues,
} from '@/forms/contactFields'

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
        setOutcome(
            await postForm('/api/contact', {
                ...values,
                turnstileToken: token,
            })
        )
    })

    return (
        <form
            className="flex max-w-xl flex-col gap-4"
            noValidate
            onFocusCapture={() => {
                setArmed(true)
            }}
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
            <HoneypotField />
            <CaptchaSlot armed={armed} onToken={setToken} siteKey={siteKey} />
            <Button isDisabled={token === undefined} type="submit">
                {t('contact.submit')}
            </Button>
            <FormStatus
                messages={{
                    'rate-limited': t('contact.tooMany'),
                    'sent': t('contact.sent'),
                    'unavailable': t('contact.unavailable'),
                    'verify-failed': t('contact.verifyFailed'),
                }}
                outcome={outcome}
            />
        </form>
    )
}
