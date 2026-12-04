import type { BaseRecord, HttpError } from '@refinedev/core'
import type { z } from 'zod'

import { employeeCustomerGetPermissionsOptions } from '@bishy/api'
import { zEmployeeUpdateCustomerModel } from '@bishy/api/schemas'
import {
    CheckboxGroupFormField,
    FormPage,
    SwitchFormField,
    TextFormField,
} from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from '@refinedev/react-hook-form'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeUpdateCustomerModel>

export function CustomerEdit() {
    const {
        control,
        handleSubmit,
        refineCore: { formLoading, onFinish, query },
    } = useForm<BaseRecord, HttpError, Values>({
        refineCoreProps: { redirect: 'show', resource: 'customers' },
        resolver: zodResolver(zEmployeeUpdateCustomerModel),
    })
    const { data } = useQuery(employeeCustomerGetPermissionsOptions())
    const groups = (data ?? []).map(group => ({
        label: group.name,
        options: group.permissions.map(permission => ({
            label: permission.name,
            value: permission.id,
        })),
    }))
    return (
        <FormPage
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
            <CheckboxGroupFormField
                control={control}
                groups={groups}
                label={t('backoffice.customers.edit.permissions')}
                name="permissions"
            />
            <SwitchFormField
                control={control}
                label={t('backoffice.customers.edit.isBlocked')}
                name="isBlocked"
            />
        </FormPage>
    )
}
