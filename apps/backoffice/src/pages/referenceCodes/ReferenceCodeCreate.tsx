import { zEmployeeCreateReferenceCodeModel } from '@bishy/api/schemas'
import { FormPage, SelectFormField, TextFormField } from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { type BaseRecord, type HttpError, useSelect } from '@refinedev/core'
import { useForm } from '@refinedev/react-hook-form'
import { z } from 'zod'

import { t } from '@/copy'

const schema = zEmployeeCreateReferenceCodeModel.extend({
    code: z.string().min(1),
})

type Values = z.infer<typeof schema>

const USER_TYPES = [
    { label: t('backoffice.userTypes.customer'), value: 0 },
    { label: t('backoffice.userTypes.employee'), value: 1 },
    { label: t('backoffice.userTypes.brand'), value: 2 },
    { label: t('backoffice.userTypes.corporate'), value: 3 },
]

export function ReferenceCodeCreate() {
    const {
        control,
        handleSubmit,
        refineCore: { formLoading, mutation, onFinish },
    } = useForm<BaseRecord, HttpError, Values>({
        defaultValues: { userType: 0 },
        refineCoreProps: { redirect: 'list', resource: 'referenceCodes' },
        resolver: zodResolver(schema),
    })
    const { options: currencies } = useSelect({
        optionLabel: 'title',
        optionValue: 'id',
        resource: 'currencies',
    })
    return (
        <FormPage
            errorMessage={mutation.error?.message}
            isLoading={false}
            isPending={formLoading}
            onSubmit={event => {
                void handleSubmit(onFinish)(event)
            }}
            title={t('backoffice.referenceCodes.create.title')}>
            <TextFormField
                control={control}
                label={t('backoffice.referenceCodes.create.code')}
                name="code"
            />
            <TextFormField
                control={control}
                label={t('backoffice.referenceCodes.create.userId')}
                name="userId"
            />
            <SelectFormField
                control={control}
                label={t('backoffice.referenceCodes.create.currencyId')}
                name="currencyId"
                options={currencies}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.referenceCodes.create.userType')}
                name="userType"
                options={USER_TYPES}
            />
            <TextFormField
                control={control}
                label={t('backoffice.referenceCodes.create.referrerAmount')}
                name="referrerAmount"
                type="number"
            />
            <TextFormField
                control={control}
                label={t('backoffice.referenceCodes.create.referredAmount')}
                name="referredAmount"
                type="number"
            />
        </FormPage>
    )
}
