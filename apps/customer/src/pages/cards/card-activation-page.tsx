import { LinkButton, PageHeader, PendingButton } from '@bishy/dashboard'
import { CardNumberField, cardNumberSchema } from '@bishy/dashboard/kit'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { useActivateCard } from '@/cards'
import { t } from '@/copy'
import { CvvField, ExpiryField } from '@/instruments/card-fields'
import {
    cvvSchema,
    expirySchema,
    splitExpiry,
} from '@/instruments/card-schemas'
import { submitSecret } from '@/instruments/submit-secret'
import { PageTitle } from '@/shell/page-title'

const activationSchema = z.object({
    cvv: cvvSchema,
    expiry: expirySchema,
    number: cardNumberSchema,
})

const EMPTY = { cvv: '', expiry: '', number: '' }

export function CardActivationPage() {
    const activate = useActivateCard()
    const [outcome, setOutcome] = useState<null | { error: null | string }>(
        null
    )
    const { control, handleSubmit, reset } = useForm<
        z.input<typeof activationSchema>,
        unknown,
        z.output<typeof activationSchema>
    >({
        defaultValues: EMPTY,
        resolver: zodResolver(activationSchema),
    })
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle title={t('customer.cards.activation.title')} />
            <PageHeader
                description={t('customer.cards.activation.tip')}
                title={t('customer.cards.activation.title')}
            />
            {outcome?.error === null ? (
                <div className="flex flex-col gap-4" role="status">
                    <p>{t('customer.cards.activation.success')}</p>
                    <LinkButton to="/cards">
                        {t('customer.cards.title')}
                    </LinkButton>
                </div>
            ) : (
                <form
                    className="flex flex-col gap-4"
                    noValidate
                    onSubmit={event => {
                        void handleSubmit(async ({ cvv, expiry, number }) => {
                            const error = await submitSecret(activate, {
                                body: { cvv, number, ...splitExpiry(expiry) },
                            })
                            setOutcome({ error })
                            reset(EMPTY)
                        })(event)
                    }}>
                    <CardNumberField
                        control={control}
                        label={t('customer.cardFields.number')}
                        name="number"
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                        <ExpiryField control={control} name="expiry" />
                        <CvvField control={control} name="cvv" />
                    </div>
                    {outcome?.error ? (
                        <p role="alert">{outcome.error}</p>
                    ) : null}
                    <PendingButton
                        className="w-fit"
                        isPending={activate.isPending}
                        type="submit">
                        {t('customer.cards.activation.submit')}
                    </PendingButton>
                </form>
            )}
        </div>
    )
}
