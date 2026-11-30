import type { BaseRecord, HttpError } from '@refinedev/core'
import type { z } from 'zod'

import { zEmployeeUpdateCustomerModel } from '@bishy/api/schemas'
import {
    CarriedFormField,
    FormPage,
    SwitchFormField,
    TextFormField,
} from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from '@refinedev/react-hook-form'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeUpdateCustomerModel>

export function CustomerEdit() {
    const {
        control,
        handleSubmit,
        refineCore: { formLoading, mutation, onFinish, query },
    } = useForm<BaseRecord, HttpError, Values>({
        refineCoreProps: { redirect: 'show', resource: 'customers' },
        resolver: zodResolver(zEmployeeUpdateCustomerModel),
    })
    return (
        <FormPage
            errorMessage={mutation.error?.message}
            isLoading={query?.isLoading ?? false}
            isPending={formLoading}
            onSubmit={handleSubmit(onFinish)}
            title={t('backoffice.customers.edit.title')}>
            <TextFormField
                control={control}
                label={t('backoffice.customers.edit.name')}
                name="name"
            />
            <TextFormField
                control={control}
                label={t('backoffice.customers.edit.surname')}
                name="surname"
            />
            <TextFormField
                control={control}
                inputMode="tel"
                label={t('backoffice.customers.edit.dialCode')}
                name="dialCode"
            />
            <TextFormField
                control={control}
                inputMode="tel"
                label={t('backoffice.customers.edit.phone')}
                name="phone"
            />
            <TextFormField
                control={control}
                inputMode="email"
                label={t('backoffice.customers.edit.email')}
                name="email"
            />
            <CarriedFormField control={control} name="permissions" />
            <SwitchFormField
                control={control}
                label={t('backoffice.customers.edit.isBlocked')}
                name="isBlocked"
            />
        </FormPage>
    )
}
