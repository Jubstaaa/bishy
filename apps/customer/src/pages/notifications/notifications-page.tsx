import { commonNotificationGetNotificationsOptions } from '@bishy/api'
import { ConfirmDialog, PageHeader, StateMessage } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { NotificationItem } from '@/pages/notifications/notification-item'
import { useNotificationActions } from '@/pages/notifications/use-notification-actions'
import { PageTitle } from '@/shell/page-title'

const PAGE_SIZE = 10

export function NotificationsPage() {
    const [pageIndex, setPageIndex] = useState(1)
    const actions = useNotificationActions()
    const { data, isError, isPending, refetch } = useQuery(
        commonNotificationGetNotificationsOptions({
            query: {
                IsDescending: true,
                PageIndex: pageIndex,
                PageSize: PAGE_SIZE,
                SortBy: 'CreateDate',
            },
        })
    )
    const unreadIds =
        data?.items.filter(item => !item.isRead).map(item => item.id) ?? []
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.notifications.title')} />
            <PageHeader
                actions={
                    <div className="flex flex-wrap gap-2">
                        <Button
                            disabled={
                                unreadIds.length === 0 || actions.isMarking
                            }
                            onClick={() => {
                                actions.markRead(unreadIds)
                            }}
                            type="button"
                            variant="outline">
                            {t('customer.notifications.markAllRead')}
                        </Button>
                        <ConfirmDialog
                            confirmLabel={t('customer.notifications.deleteAll')}
                            description={t(
                                'customer.notifications.deleteAllDescription'
                            )}
                            onConfirm={actions.removeAll}
                            title={t('customer.notifications.deleteAllTitle')}>
                            <Button type="button" variant="outline">
                                {t('customer.notifications.deleteAll')}
                            </Button>
                        </ConfirmDialog>
                    </div>
                }
                title={t('customer.notifications.title')}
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
            ) : data.items.length === 0 ? (
                <StateMessage
                    empty={{
                        hint: t('customer.notifications.empty.hint'),
                        title: t('customer.notifications.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <>
                    <ul className="flex flex-col gap-3">
                        {data.items.map(item => (
                            <NotificationItem
                                item={item}
                                key={item.id}
                                onMarkRead={() => {
                                    actions.markRead([item.id])
                                }}
                                onRemove={() => {
                                    actions.remove(item.id)
                                }}
                            />
                        ))}
                    </ul>
                    <Pager
                        hasNext={data.hasNextPage}
                        onChange={setPageIndex}
                        pageCount={data.maxPageCount}
                        pageIndex={pageIndex}
                    />
                </>
            )}
        </div>
    )
}

function Pager({
    hasNext,
    onChange,
    pageCount,
    pageIndex,
}: {
    hasNext: boolean
    onChange: (pageIndex: number) => void
    pageCount: number
    pageIndex: number
}) {
    return (
        <nav
            aria-label={t('customer.notifications.pagination')}
            className="flex items-center justify-between">
            <Button
                disabled={pageIndex <= 1}
                onClick={() => {
                    onChange(pageIndex - 1)
                }}
                type="button"
                variant="outline">
                {t('customer.notifications.previous')}
            </Button>
            <span className="text-sm text-muted-foreground">
                {pageIndex} / {pageCount}
            </span>
            <Button
                disabled={!hasNext}
                onClick={() => {
                    onChange(pageIndex + 1)
                }}
                type="button"
                variant="outline">
                {t('customer.notifications.next')}
            </Button>
        </nav>
    )
}
