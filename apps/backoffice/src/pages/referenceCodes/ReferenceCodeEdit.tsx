import type { BaseRecord, HttpError } from '@refinedev/core'
import type { z } from 'zod'

import { zEmployeeUpdateReferenceCodeModel } from '@bishy/api/schemas'
import { FormPage, SelectFormField } from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from '@refinedev/react-hook-form'

import { t } from '@/copy'
import { statusFilter } from '@/pages/statusFilter'

type Values = z.infer<typeof zEmployeeUpdateReferenceCodeModel>

const STATUS_OPTIONS = (() => {
    const filter = statusFilter('')
    return filter.kind === 'select' ? filter.options : []
})()

export function ReferenceCodeEdit() {
    const {
        control,
        handleSubmit,
        refineCore: { formLoading, mutation, onFinish, query },
    } = useForm<BaseRecord, HttpError, Values>({
        refineCoreProps: { redirect: 'show', resource: 'referenceCodes' },
        resolver: zodResolver(zEmployeeUpdateReferenceCodeModel),
    })
    return (
        <FormPage
            errorMessage={mutation.error?.message}
            isLoading={query?.isLoading ?? false}
            isPending={formLoading}
            onSubmit={event => {
                void handleSubmit(onFinish)(event)
            }}
            title={t('backoffice.referenceCodes.edit.title')}>
            <SelectFormField
                control={control}
                label={t('backoffice.referenceCodes.edit.status')}
                name="status"
                options={STATUS_OPTIONS}
            />
        </FormPage>
    )
}
