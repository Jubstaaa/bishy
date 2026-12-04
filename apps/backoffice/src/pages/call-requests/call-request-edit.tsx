import type { BaseRecord, HttpError } from '@refinedev/core'
import type { z } from 'zod'

import { zEmployeeUpdateCallRequestModel } from '@bishy/api/schemas'
import { FormPage, SelectFormField, TextFormField } from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from '@refinedev/react-hook-form'

import { t } from '@/copy'
import { CALL_REQUEST_STATUSES } from '@/enum-options'

type Values = z.infer<typeof zEmployeeUpdateCallRequestModel>

export function CallRequestEdit() {
    const {
        control,
        handleSubmit,
        refineCore: { formLoading, onFinish, query },
    } = useForm<BaseRecord, HttpError, Values>({
        refineCoreProps: { redirect: 'show', resource: 'callRequests' },
        resolver: zodResolver(zEmployeeUpdateCallRequestModel),
    })
    return (
        <FormPage
            isLoading={query?.isLoading ?? false}
            isPending={formLoading}
            onSubmit={handleSubmit(onFinish)}
            title={t('backoffice.callRequests.edit.title')}>
            <SelectFormField
                control={control}
                label={t('backoffice.callRequests.edit.callRequestStatus')}
                name="callRequestStatus"
                options={CALL_REQUEST_STATUSES}
            />
            <TextFormField
                control={control}
                inputMode="numeric"
                label={t('backoffice.callRequests.edit.callCount')}
                name="callCount"
                type="number"
            />
        </FormPage>
    )
}
