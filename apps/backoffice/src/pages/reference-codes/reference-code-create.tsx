import { UserType } from '@bishy/api'
import { zEmployeeCreateReferenceCodeModel } from '@bishy/api/schemas'
import { FormPage, SelectFormField, TextFormField } from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { type BaseRecord, type HttpError, useSelect } from '@refinedev/core'
import { useForm } from '@refinedev/react-hook-form'
import { z } from 'zod'

import { t } from '@/copy'
import { USER_TYPES } from '@/enum-options'

const schema = zEmployeeCreateReferenceCodeModel.extend({
    code: z.string().min(1),
})

type Values = z.infer<typeof schema>

export function ReferenceCodeCreate() {
    const {
        control,
        handleSubmit,
        refineCore: { formLoading, onFinish },
    } = useForm<BaseRecord, HttpError, Values>({
        defaultValues: { userType: UserType.CUSTOMER },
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
            isLoading={false}
            isPending={formLoading}
            onSubmit={handleSubmit(onFinish)}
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
