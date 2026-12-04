import type { ReactNode } from 'react'

import { Skeleton } from '@bishy/ui/components/skeleton'
import { type BaseRecord, useShow } from '@refinedev/core'

import { type DescriptionItem, DescriptionList } from './description-list'
import { PageHeader } from './page-header'
import { StateMessage } from './state-message'

export function ShowPage<T extends BaseRecord>({
    actions,
    children,
    items,
    title,
}: {
    actions?: (record: T) => ReactNode
    children?: (record: T) => ReactNode
    items: (record: T) => DescriptionItem[]
    title: string
}) {
    const { query } = useShow<T>()
    const record = query.data?.data
    if (query.isError)
        return (
            <StateMessage
                error={query.error}
                isError
                onRetry={() => {
                    void query.refetch()
                }}
            />
        )
    if (!record)
        return (
            <div aria-busy="true" className="flex flex-col gap-4">
                <PageHeader title={title} />
                <Skeleton className="h-40 w-full rounded-xl" />
            </div>
        )
    return (
        <div className="flex flex-col gap-6">
            <PageHeader actions={actions?.(record)} title={title} />
            <DescriptionList items={items(record)} />
            {children?.(record)}
        </div>
    )
}
