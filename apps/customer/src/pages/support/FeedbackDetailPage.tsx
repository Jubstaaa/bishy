import { customerFeedbackGetFeedbackByIdOptions } from '@bishy/api'
import {
    DescriptionList,
    formatDateTime,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from '@untitledui/icons'
import { Link, useParams } from 'react-router'

import { t } from '@/copy'
import { feedbackStatusLabel } from '@/pages/support/feedbackStatus'
import { PageTitle } from '@/shell/PageTitle'

export function FeedbackDetailPage() {
    const { id = '' } = useParams()
    const {
        data: feedback,
        isError,
        isPending,
        refetch,
    } = useQuery(customerFeedbackGetFeedbackByIdOptions({ path: { id } }))
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.feedback.detail.title')} />
            <Link
                className="flex w-fit items-center gap-2 rounded text-sm font-medium text-brand-secondary outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                to="/support/feedback">
                <ArrowLeft aria-hidden="true" size={16} />
                {t('customer.feedback.detail.back')}
            </Link>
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
            ) : (
                <>
                    <PageHeader
                        description={t('customer.feedback.detail.description')}
                        title={feedback.title}
                    />
                    <DescriptionList
                        items={[
                            {
                                label: t('customer.feedback.detail.message'),
                                value: feedback.message,
                            },
                            {
                                label: t('customer.feedback.detail.response'),
                                value:
                                    feedback.response ??
                                    t('customer.feedback.detail.noResponse'),
                            },
                            {
                                label: feedbackStatusLabel(
                                    feedback.feedbackStatus
                                ),
                                value: formatDateTime(feedback.date),
                            },
                        ]}
                    />
                </>
            )}
        </div>
    )
}
