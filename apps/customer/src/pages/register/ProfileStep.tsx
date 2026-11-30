import { PendingButton, TextFormField } from '@bishy/dashboard'
import { PinField } from '@bishy/dashboard/kit'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { t } from '@/copy'
import {
    profileSchema,
    type ProfileValues,
} from '@/pages/register/registerSchemas'

export function ProfileStep({
    onSubmit,
}: {
    onSubmit: (values: ProfileValues) => Promise<void>
}) {
    const { control, formState, handleSubmit } = useForm<ProfileValues>({
        defaultValues: {
            email: '',
            name: '',
            password: '',
            passwordVerify: '',
            referenceCode: '',
            surname: '',
        },
        resolver: zodResolver(profileSchema),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(onSubmit)(event)
            }}>
            <TextFormField
                autoComplete="given-name"
                control={control}
                label={t('customer.register.profile.name')}
                name="name"
            />
            <TextFormField
                autoComplete="family-name"
                control={control}
                label={t('customer.register.profile.surname')}
                name="surname"
            />
            <TextFormField
                autoComplete="email"
                control={control}
                inputMode="email"
                label={t('customer.register.profile.email')}
                name="email"
            />
            <PinField
                autoComplete="new-password"
                control={control}
                label={t('customer.register.profile.pin')}
                name="password"
            />
            <PinField
                autoComplete="new-password"
                control={control}
                label={t('customer.register.profile.pinVerify')}
                name="passwordVerify"
            />
            <TextFormField
                autoComplete="off"
                control={control}
                label={t('customer.register.profile.referenceCode')}
                name="referenceCode"
            />
            <PendingButton isPending={formState.isSubmitting} type="submit">
                {t('customer.register.next')}
            </PendingButton>
        </form>
    )
}
