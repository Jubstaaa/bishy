import { customerFeedbackGetFeedbacksOptions } from '@bishy/api'
import {
    formatDateTime,
    PageHeader,
    StateMessage,
    StatusBadge,
} from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'

import { t } from '@/copy'
import { feedbackStatusLabel } from '@/pages/support/feedbackStatus'
import { PageTitle } from '@/shell/PageTitle'

export function FeedbackListPage() {
    const { data, isError, isPending, refetch } = useQuery(
        customerFeedbackGetFeedbacksOptions({
            query: { pageIndex: 1, pageSize: 50, type: 0 },
        })
    )
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.feedback.list.title')} />
            <PageHeader title={t('customer.feedback.list.title')} />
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
            ) : data.items.length === 0 ? (
                <StateMessage
                    empty={{
                        hint: t('customer.feedback.list.empty.hint'),
                        title: t('customer.feedback.list.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <ul className="flex flex-col gap-3">
                    {data.items.map(item => (
                        <li key={item.id}>
                            <Link
                                className="flex items-start justify-between gap-3 rounded-2xl bg-ui-primary p-4 outline-none ring-1 ring-ui-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                                to={`/support/feedback/${item.id}`}>
                                <span className="min-w-0">
                                    <span className="block font-medium">
                                        {item.title}
                                    </span>
                                    <span className="block text-xs text-tertiary">
                                        {formatDateTime(item.date)}
                                    </span>
                                </span>
                                <StatusBadge
                                    tone={
                                        item.feedbackStatus === 0
                                            ? 'neutral'
                                            : 'success'
                                    }>
                                    {feedbackStatusLabel(item.feedbackStatus)}
                                </StatusBadge>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
