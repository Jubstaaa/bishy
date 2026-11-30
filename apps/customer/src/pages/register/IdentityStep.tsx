import { PendingButton, SelectFormField, TextFormField } from '@bishy/dashboard'
import { TcknField } from '@bishy/dashboard/kit'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { t } from '@/copy'
import { AddressFields } from '@/pages/register/AddressFields'
import {
    identitySchema,
    type IdentityValues,
} from '@/pages/register/registerSchemas'

const GENDERS = [
    { label: t('customer.register.identity.male'), value: 1 },
    { label: t('customer.register.identity.female'), value: 2 },
]

export function IdentityStep({
    onSubmit,
}: {
    onSubmit: (values: IdentityValues) => Promise<void>
}) {
    const { control, formState, handleSubmit, setValue } =
        useForm<IdentityValues>({
            defaultValues: {
                address: '',
                birthday: '',
                cityId: '',
                countryId: '',
                districtId: '',
                identityNumber: '',
                neighbourhoodId: '',
                serialNumber: '',
            },
            resolver: zodResolver(identitySchema),
        })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(onSubmit)(event)
            }}>
            <TcknField
                control={control}
                label={t('customer.register.identity.identityNumberLabel')}
                name="identityNumber"
            />
            <TextFormField
                autoComplete="off"
                control={control}
                label={t('customer.register.identity.serialNumberLabel')}
                name="serialNumber"
            />
            <TextFormField
                autoComplete="bday"
                control={control}
                label={t('customer.register.identity.birthday')}
                name="birthday"
                type="date"
            />
            <SelectFormField
                control={control}
                label={t('customer.register.identity.gender')}
                name="gender"
                options={GENDERS}
            />
            <AddressFields control={control} setValue={setValue} />
            <TextFormField
                autoComplete="street-address"
                control={control}
                label={t('customer.register.identity.address')}
                name="address"
            />
            <PendingButton isPending={formState.isSubmitting} type="submit">
                {t('customer.register.next')}
            </PendingButton>
        </form>
    )
}
