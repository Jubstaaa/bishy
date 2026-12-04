import type { BaseRecord, HttpError } from '@refinedev/core'

import { zEmployeeUpdateFeedbackModel } from '@bishy/api/schemas'
import { FormPage, TextFormField } from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from '@refinedev/react-hook-form'
import { z } from 'zod'

import { t } from '@/copy'

const schema = zEmployeeUpdateFeedbackModel.extend({
    response: z.string().min(1),
})

type Values = z.infer<typeof schema>

export function FeedbackEdit() {
    const {
        control,
        handleSubmit,
        refineCore: { formLoading, onFinish, query },
    } = useForm<BaseRecord, HttpError, Values>({
        refineCoreProps: { redirect: 'show', resource: 'feedbacks' },
        resolver: zodResolver(schema),
    })
    return (
        <FormPage
            confirmation={{
                confirmLabel: t('backoffice.feedbacks.edit.confirmLabel'),
                description: t('backoffice.feedbacks.edit.confirmDescription'),
                title: t('backoffice.feedbacks.edit.confirmTitle'),
            }}
            isLoading={query?.isLoading ?? false}
            isPending={formLoading}
            onSubmit={handleSubmit(onFinish)}
            title={t('backoffice.feedbacks.edit.title')}>
            <TextFormField
                control={control}
                label={t('backoffice.feedbacks.edit.response')}
                multiline
                name="response"
            />
        </FormPage>
    )
}
