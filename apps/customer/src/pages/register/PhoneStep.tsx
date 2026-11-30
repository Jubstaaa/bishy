import { PendingButton, TextFormField } from '@bishy/dashboard'
import { AgreementCheckboxes } from '@bishy/dashboard/kit'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { t } from '@/copy'
import {
    AGREEMENT_IDS,
    phoneStepSchema,
    type PhoneStepValues,
} from '@/pages/register/registerSchemas'

const AGREEMENTS = AGREEMENT_IDS.map(id => ({
    id,
    label: t(`customer.register.agreements.${id}`),
}))

export function PhoneStep({
    onSubmit,
}: {
    onSubmit: (values: PhoneStepValues) => Promise<void>
}) {
    const { control, formState, handleSubmit } = useForm<PhoneStepValues>({
        defaultValues: { agreements: [], phone: '' },
        resolver: zodResolver(phoneStepSchema),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(onSubmit)(event)
            }}>
            <TextFormField
                autoComplete="tel"
                control={control}
                inputMode="tel"
                label={t('customer.login.phone')}
                name="phone"
            />
            <AgreementCheckboxes
                agreements={AGREEMENTS}
                control={control}
                name="agreements"
            />
            <PendingButton isPending={formState.isSubmitting} type="submit">
                {t('customer.register.sendCode')}
            </PendingButton>
        </form>
    )
}
