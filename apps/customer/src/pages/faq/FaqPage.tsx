import { customerFaqGetFaqsForCustomerOptions } from '@bishy/api'
import { PageHeader, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'

const WEB_PLATFORM = 1

export function FaqPage() {
    const { data, isError, isPending, refetch } = useQuery(
        customerFaqGetFaqsForCustomerOptions({
            headers: { 'Platform-Type': WEB_PLATFORM },
        })
    )
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.faq.title')} />
            <PageHeader
                description={t('customer.faq.description')}
                title={t('customer.faq.title')}
            />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton aria-busy="true" className="h-40 w-full rounded-xl" />
            ) : (
                <ul className="flex flex-col gap-3">
                    {[...data]
                        .sort((a, b) => a.sequence - b.sequence)
                        .map(item => (
                            <li key={item.id}>
                                <details className="rounded-2xl bg-surface p-4 ring-1 ring-foreground/10">
                                    <summary className="cursor-pointer font-medium">
                                        {item.question}
                                    </summary>
                                    <p className="mt-2 text-muted-foreground">
                                        {item.answer}
                                    </p>
                                </details>
                            </li>
                        ))}
                </ul>
            )}
        </div>
    )
}
