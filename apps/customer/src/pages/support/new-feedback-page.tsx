import {
    customerFeedbackCreateFeedbackMutation,
    customerFeedbackTemplateGetFeedbackTemplatesOptions,
    FeedbackTemplateType,
} from '@bishy/api'
import {
    notify,
    PageHeader,
    PendingButton,
    StateMessage,
} from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate } from 'react-router'

import { t } from '@/copy'
import { TemplateChoice } from '@/pages/support/template-choice'
import { PageTitle } from '@/shell/page-title'

export function NewFeedbackPage() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const [templateId, setTemplateId] = useState('')
    const [missing, setMissing] = useState(false)
    const { data, isError, isPending, refetch } = useQuery(
        customerFeedbackTemplateGetFeedbackTemplatesOptions({
            query: { type: FeedbackTemplateType.IN_APP },
        })
    )
    const create = useMutation({
        ...customerFeedbackCreateFeedbackMutation(),
        onError: error => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries()
            notify({
                message: t('customer.feedback.create.sent'),
                type: 'success',
            })
            await navigate('/support/feedback')
        },
    })
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.feedback.create.title')} />
            <PageHeader
                description={t('customer.feedback.create.description')}
                title={t('customer.feedback.create.title')}
            />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton
                    aria-busy="true"
                    className="h-40 w-full rounded-2xl"
                />
            ) : data.length === 0 ? (
                <StateMessage
                    empty={{
                        hint: '',
                        title: t('customer.feedback.create.noTemplates'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <form
                    className="flex flex-col gap-4"
                    onSubmit={event => {
                        event.preventDefault()
                        setMissing(templateId === '')
                        if (templateId !== '')
                            create.mutate({
                                body: { feedbackTemplateId: templateId },
                            })
                    }}>
                    <fieldset className="flex flex-col gap-2">
                        <legend className="mb-2 font-medium">
                            {t('customer.feedback.create.templateHint')}
                        </legend>
                        {data.map(template => (
                            <TemplateChoice
                                checked={templateId === template.id}
                                key={template.id}
                                onSelect={() => {
                                    setTemplateId(template.id)
                                    setMissing(false)
                                }}
                                template={template}
                            />
                        ))}
                        {missing ? (
                            <p
                                className="text-sm text-destructive"
                                role="alert">
                                {t('customer.feedback.create.templateRequired')}
                            </p>
                        ) : null}
                    </fieldset>
                    <PendingButton
                        className="w-fit"
                        isPending={create.isPending}
                        type="submit">
                        {t('customer.feedback.create.submit')}
                    </PendingButton>
                </form>
            )}
        </div>
    )
}
