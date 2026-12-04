import type {
    InfiniteData,
    UseInfiniteQueryResult,
} from '@tanstack/react-query'
import type { ReactNode } from 'react'

import { StateMessage } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'

import { t } from '@/copy'

export function PagedList<T extends { id: string }>({
    empty,
    label,
    query: {
        data,
        fetchNextPage,
        hasNextPage,
        isError,
        isFetchingNextPage,
        isPending,
        refetch,
    },
    renderItem,
}: {
    empty: { hint: string; title: string }
    label: string
    query: UseInfiniteQueryResult<InfiniteData<{ items: T[] }>>
    renderItem: (item: T) => ReactNode
}) {
    const items = data?.pages.flatMap(page => page.items) ?? []
    if (isError)
        return (
            <StateMessage
                isError
                onRetry={() => {
                    void refetch()
                }}
            />
        )
    if (isPending)
        return <Skeleton aria-busy="true" className="h-16 w-full rounded-2xl" />
    if (items.length === 0)
        return (
            <StateMessage
                empty={empty}
                isError={false}
                onRetry={() => undefined}
            />
        )
    return (
        <>
            <ul aria-label={label} className="flex flex-col gap-2">
                {items.map(item => (
                    <li key={item.id}>{renderItem(item)}</li>
                ))}
            </ul>
            {hasNextPage ? (
                <Button
                    className="self-center"
                    disabled={isFetchingNextPage}
                    onClick={() => {
                        void fetchNextPage()
                    }}
                    type="button"
                    variant="outline">
                    {t('customer.friends.loadMore')}
                </Button>
            ) : null}
        </>
    )
}
